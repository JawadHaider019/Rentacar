"use client";

import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes, faSave, faPlus, faTrash, faCheckCircle } from "@fortawesome/free-solid-svg-icons";

// Define proper interfaces
interface Issue {
  id: number;
  description: string;
  estimatedCost: number;
  actualCost?: number;
  isCompleted?: boolean;
}

interface MaintenanceRecord {
  id: number;
  issues: Issue[];
  date: string;
  expectedEndDate: string;
  estimatedCost: number;
  actualCost?: number;
  shopName: string;
}

interface MaintenanceEditProps {
  vehicle?: any;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedRecords: any) => void;
  isCompleteMode?: boolean;
}

export default function AddMaintenance({ 
  vehicle, 
  isOpen, 
  onClose, 
  onSave, 
  isCompleteMode = false 
}: MaintenanceEditProps) {
  const [formData, setFormData] = useState<MaintenanceRecord>({
    id: Date.now(),
    issues: [],
    date: "",
    expectedEndDate: "",
    estimatedCost: 0,
    actualCost: 0,
    shopName: "",
  });

  // Reset form when modal opens/closes - moved to top level
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      // Reset form data when opening
      setFormData({
        id: Date.now(),
        issues: [],
        date: "",
        expectedEndDate: "",
        estimatedCost: 0,
        actualCost: 0,
        shopName: "",
      });
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Auto-calc estimated cost - moved to top level
  useEffect(() => {
    const estimatedTotal = formData.issues.reduce((sum, issue) => sum + (issue.estimatedCost || 0), 0);
    setFormData(prev => ({ ...prev, estimatedCost: estimatedTotal }));
  }, [formData.issues]);

  // Auto-calc actual cost in complete mode - moved to top level
  useEffect(() => {
    if (isCompleteMode) {
      const actualTotal = formData.issues.reduce((sum, issue) => sum + (issue.actualCost || 0), 0);
      setFormData(prev => ({ ...prev, actualCost: actualTotal }));
    }
  }, [formData.issues, isCompleteMode]);

  // Don't render if not open - moved after all hooks
  if (!isOpen) return null;

  const handleChange = (field: keyof MaintenanceRecord, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleIssueChange = (id: number, field: keyof Issue, value: any) => {
    setFormData(prev => ({
      ...prev,
      issues: prev.issues.map(issue =>
        issue.id === id ? { ...issue, [field]: value } : issue
      ),
    }));
  };

  const addIssue = () => {
    setFormData(prev => ({
      ...prev,
      issues: [
        ...prev.issues,
        { id: Date.now(), description: "", estimatedCost: 0, actualCost: 0, isCompleted: false },
      ],
    }));
  };

  const removeIssue = (id: number) => {
    setFormData(prev => ({
      ...prev,
      issues: prev.issues.filter(issue => issue.id !== id),
    }));
  };

  const toggleIssueCompletion = (id: number) => {
    setFormData(prev => ({
      ...prev,
      issues: prev.issues.map(issue =>
        issue.id === id
          ? {
              ...issue,
              isCompleted: !issue.isCompleted,
              actualCost: !issue.isCompleted ? issue.estimatedCost : 0,
            }
          : issue
      ),
    }));
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = {
      ...formData,
      issues: formData.issues.filter(i => i.description.trim() !== ""),
    };
    
    // Convert to the format expected by onSave
    const maintenanceRecords = cleaned.issues.map(issue => ({
      id: issue.id,
      description: issue.description,
      cost: issue.estimatedCost,
      date: cleaned.date,
      expectedEndDate: cleaned.expectedEndDate,
      shopName: cleaned.shopName,
      // Add actual cost if in complete mode
      ...(isCompleteMode && {
        actualCost: issue.actualCost,
        isCompleted: issue.isCompleted
      })
    }));
    
    onSave(maintenanceRecords);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-100 z-10 hover:text-white"
      >
        <FontAwesomeIcon icon={faTimes} className="w-6 h-6" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl shadow-lg w-full max-w-4xl relative max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6">
          <h2 className="text-xl font-semibold text-center mb-4">
            {isCompleteMode ? "Complete Maintenance" : "Add Maintenance"}
          </h2>

          <form onSubmit={submitForm} className="space-y-6">
            {/* Shop Name */}
            <div>
              <label className="block text-sm font-medium text-gray-600">Shop Name</label>
              <input
                type="text"
                value={formData.shopName}
                onChange={(e) => handleChange("shopName", e.target.value)}
                className="input w-full"
                placeholder="Enter shop name"
                required
              />
            </div>

            {/* Start + Expected End Dates */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-600">Start Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange("date", e.target.value)}
                  className="input w-full"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600">
                  {isCompleteMode ? "Actual End Date" : "Expected End Date"}
                </label>
                <input
                  type="date"
                  value={formData.expectedEndDate}
                  onChange={(e) => handleChange("expectedEndDate", e.target.value)}
                  className="input w-full"
                  required
                />
              </div>
            </div>

            {/* Issues List */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Issues {isCompleteMode && "- Mark completed issues and enter actual costs"}
              </label>
              {formData.issues.map((issue) => (
                <div
                  key={issue.id}
                  className="flex items-center gap-2 mb-3 p-3 border rounded-lg"
                >
                  {isCompleteMode && (
                    <button
                      type="button"
                      onClick={() => toggleIssueCompletion(issue.id)}
                      className={`p-2 rounded ${
                        issue.isCompleted
                          ? "bg-green-100 text-green-600"
                          : "bg-gray-100 text-gray-400"
                      }`}
                      title={
                        issue.isCompleted
                          ? "Mark as incomplete"
                          : "Mark as complete"
                      }
                    >
                      <FontAwesomeIcon icon={faCheckCircle} />
                    </button>
                  )}

                  <input
                    type="text"
                    value={issue.description}
                    onChange={(e) =>
                      handleIssueChange(issue.id, "description", e.target.value)
                    }
                    className="input flex-1"
                    placeholder="Issue description"
                    required
                  />

                  <div className="flex gap-2">
                    <div className="relative">
                      <input
                        type="number"
                        value={issue.estimatedCost}
                        onChange={(e) =>
                          handleIssueChange(
                            issue.id,
                            "estimatedCost",
                            parseFloat(e.target.value) || 0
                          )
                        }
                        className="input w-32 bg-blue-50"
                        placeholder="Estimate"
                        min={0}
                        required
                      />
                      <span className="absolute right-2 top-2 text-xs text-gray-500">
                        est.
                      </span>
                    </div>

                    {isCompleteMode && (
                      <div className="relative">
                        <input
                          type="number"
                          value={issue.actualCost || ""}
                          onChange={(e) =>
                            handleIssueChange(
                              issue.id,
                              "actualCost",
                              parseFloat(e.target.value) || 0
                            )
                          }
                          className={`input w-32 ${
                            issue.actualCost !== issue.estimatedCost
                              ? "bg-orange-50 border-orange-200"
                              : "bg-green-50"
                          }`}
                          placeholder="Actual"
                          min={0}
                          disabled={!issue.isCompleted}
                        />
                        <span className="absolute right-2 top-2 text-xs text-gray-500">
                          act.
                        </span>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => removeIssue(issue.id)}
                    className="text-red-500 hover:text-red-700 p-2"
                    title="Remove Issue"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={addIssue}
                className="btn btn-secondary mt-2 flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faPlus} /> Add Issue
              </button>
            </div>

            {/* Cost Summary */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Total Estimated Cost (Rs.)
                </label>
                <input
                  type="number"
                  value={formData.estimatedCost}
                  readOnly
                  className="input w-full bg-blue-50 font-semibold"
                />
              </div>

              {isCompleteMode && (
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Total Actual Cost (Rs.)
                  </label>
                  <input
                    type="number"
                    value={formData.actualCost}
                    readOnly
                    className={`input w-full font-semibold ${
                      (formData.actualCost ?? 0) > formData.estimatedCost
                        ? "bg-red-50 text-red-700"
                        : "bg-green-50 text-green-700"
                    }`}
                  />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-4 border-t border-gray-200 gap-3">
              <button
                type="button"
                onClick={onClose}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`btn flex items-center gap-2 ${
                  isCompleteMode
                    ? "bg-green-600 hover:bg-green-700"
                    : "btn-primary"
                }`}
              >
                <FontAwesomeIcon icon={faSave} />
                {isCompleteMode ? "Complete Maintenance" : "Save Maintenance"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}