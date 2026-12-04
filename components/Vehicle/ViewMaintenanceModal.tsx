"use client";
import { MaintenanceRecord, Issue } from "@/lib/MaintenanceData"; 
import Image from 'next/image';
import { useState, useMemo, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faTimes, 
  faCheckCircle, 
  faWarehouse,
  faCalendarDay,
  faWrench,
  faFileInvoiceDollar,
  faReceipt,
  faCalendarAlt,
  faMoneyBillWave,
  faEdit,
  faPlus,
  faTrash
} from "@fortawesome/free-solid-svg-icons";


interface MaintenanceViewProps {
  isOpen: boolean;
  onClose: () => void;
  maintenanceRecords: MaintenanceRecord[];
  onComplete: (updatedRecord: MaintenanceRecord) => void;
  onUpdate: (updatedRecord: MaintenanceRecord) => void;
}

interface MaintenanceIssue {
  id: number; 
  description: string;
  date: string;
  estimatedCost: number;
  actualCost?: number;
  status: 'pending' | 'in-progress' | 'completed';
}

export default function MaintenanceViewModal({
  isOpen,
  onClose,
  maintenanceRecords,
  onComplete,
  onUpdate,
}: MaintenanceViewProps) {
  const [completionMode, setCompletionMode] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [billImage, setBillImage] = useState<File | null>(null);
  const [billPreview, setBillPreview] = useState<string | null>(null);
  const [actualCost, setActualCost] = useState<number>(0);
  const [endDate, setEndDate] = useState<string>("");
  const [editingCost, setEditingCost] = useState(false);
  const [estimatedCost, setEstimatedCost] = useState<number>(0);

  // Edit state
  const [editForm, setEditForm] = useState({
    shopName: "",
    date: "",
    expectedEndDate: "",
    issues: [] as MaintenanceIssue[]
  });

  if (!isOpen) return null;

  // Calculate days left
  const getDaysLeft = (record: MaintenanceRecord) => {
    if (!record.expectedEndDate) return null;
    const today = new Date();
    const endDate = new Date(record.expectedEndDate);
    const timeDiff = endDate.getTime() - today.getTime();
    return Math.ceil(timeDiff / (1000 * 3600 * 24));
  };

  // Latest ongoing record
  const latestRecord = maintenanceRecords
    ?.filter(r => r.status !== "completed")
    ?.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];

  const issues = latestRecord?.issues || [];

  const totalEstimatedCost = useMemo(() => {
    return issues.reduce((total, issue) => total + (issue.estimatedCost || 0), 0);
  }, [issues]);

  // ✅ Initialize edit form only when entering edit mode
  useEffect(() => {
    if (editMode && latestRecord) {
      setEditForm({
        shopName: latestRecord.shopName || "",
        date: latestRecord.date || "",
        expectedEndDate: latestRecord.expectedEndDate || "",
        issues: latestRecord.issues?.map(issue => ({
          id: issue.id,
          description: issue.description,
          date: issue.date,
          estimatedCost: issue.estimatedCost || 0,
          actualCost: issue.actualCost || 0,
          status: issue.status || "pending"
        })) || []
      });
    }
  }, [editMode, latestRecord]);

  // File upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBillImage(file);
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => setBillPreview(e.target?.result as string);
        reader.readAsDataURL(file);
      } else {
        setBillPreview(null);
      }
    }
  };

  const handleCancelCompletion = () => {
    setCompletionMode(false);
    setBillImage(null);
    setBillPreview(null);
    setActualCost(0);
    setEndDate("");
    setEditingCost(false);
  };

  const handleCancelEdit = () => {
    setEditMode(false);
    setEditForm({
      shopName: "",
      date: "",
      expectedEndDate: "",
      issues: []
    });
  };

  // Edit issue functions
  const updateIssue = (index: number, field: keyof MaintenanceIssue, value: any) => {
    const updatedIssues = [...editForm.issues];
    updatedIssues[index] = { ...updatedIssues[index], [field]: value };
    setEditForm(prev => ({ ...prev, issues: updatedIssues }));
  };

  const addNewIssue = () => {
    const newIssue: MaintenanceIssue = {
      id: Date.now(), // ✅ number instead of string
      description: "",
      date: new Date().toISOString().split("T")[0],
      estimatedCost: 0,
      status: "pending"
    };
    setEditForm(prev => ({ ...prev, issues: [...prev.issues, newIssue] }));
  };

  const removeIssue = (index: number) => {
    setEditForm(prev => ({
      ...prev,
      issues: prev.issues.filter((_, i) => i !== index)
    }));
  };

  const saveEdit = () => {
    if (latestRecord) {
      const updatedRecord: MaintenanceRecord = {
        ...latestRecord,
        shopName: editForm.shopName,
        date: editForm.date,
        expectedEndDate: editForm.expectedEndDate,
        issues: editForm.issues,
        estimatedCost: editForm.issues.reduce((t, issue) => t + (issue.estimatedCost || 0), 0)
      };
      onUpdate(updatedRecord);
      setEditMode(false);
    }
  };

  // ✅ You need this helper
  const handleEditClick = () => setEditMode(true);

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <button 
            onClick={onClose}
            className=" absolute top-4 right-4"
          >
            <FontAwesomeIcon icon={faTimes} className="w-5 h-5 text-gray-100" />
          </button>

      <div onClick={e => e.stopPropagation()} className="bg-white rounded-xl shadow-lg w-full max-w-4xl p-6 max-h-[90vh] overflow-y-auto scrollbar-hide">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {!completionMode ? "Current Maintenance" : "Complete Maintenance"}
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              {!completionMode ? "Review ongoing maintenance details" : "Finalize maintenance completion"}
            </p>
          </div>
        </div>

        {/* Current Record */}
        {!completionMode && !editMode && (
          <>
            {latestRecord ? (
              <div className="space-y-6">
                {/* Service Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Service Center */}
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <FontAwesomeIcon icon={faWarehouse} className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Service Center</h3>
                        <p className="text-gray-700">{latestRecord.shopName || "N/A"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Start Date */}
                  <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <FontAwesomeIcon icon={faCalendarDay} className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Start Date</h3>
                        <p className="text-gray-700">{latestRecord.date || "N/A"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Days Left */}
                  <div className={`rounded-lg p-4 border ${
                    latestRecord.expectedEndDate 
                      ? getDaysLeft(latestRecord)! <= 3 
                        ? "bg-red-50 border-red-100" 
                        : getDaysLeft(latestRecord)! <= 7 
                          ? "bg-yellow-50 border-yellow-100"
                          : "bg-purple-50 border-purple-100"
                      : "bg-gray-50 border-gray-100"
                  }`}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`p-2 rounded-lg ${
                        latestRecord.expectedEndDate 
                          ? getDaysLeft(latestRecord)! <= 3 
                            ? "bg-red-100 text-red-600" 
                            : getDaysLeft(latestRecord)! <= 7 
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-purple-100 text-purple-600"
                          : "bg-gray-100 text-gray-600"
                      }`}>
                        <FontAwesomeIcon icon={faCalendarAlt} className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {latestRecord.expectedEndDate ? "Days Left" : "Expected Date"}
                        </h3>
                      <p
  className={`text-lg font-bold ${
    latestRecord.expectedEndDate
      ? getDaysLeft(latestRecord)! <= 3
        ? "text-red-700"
        : getDaysLeft(latestRecord)! <= 7
        ? "text-yellow-700"
        : "text-purple-700"
      : "text-gray-700"
  }`}
>
  {latestRecord.expectedEndDate
    ? getDaysLeft(latestRecord)! > 0
      ? `${getDaysLeft(latestRecord)} days left`
      : getDaysLeft(latestRecord)! === 0
      ? "Due Today"
      : `${Math.abs(getDaysLeft(latestRecord)!)} days late`
    : "Not set"}
</p>

                        {latestRecord.expectedEndDate && (
                          <p className="text-sm text-gray-600">
                            Until {latestRecord.expectedEndDate}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Estimated Cost */}
                <div className="bg-orange-50 rounded-lg p-5 border border-orange-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <FontAwesomeIcon icon={faMoneyBillWave} className="w-5 h-5 text-orange-600" />
                      <h3 className="text-lg font-semibold text-gray-900">Estimated Cost</h3>
                    </div>
                    <span className="text-2xl font-bold text-orange-700">
                      Rs. {totalEstimatedCost.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Issues */}
                {issues.length > 0 ? (
                  <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <FontAwesomeIcon icon={faWrench} className="w-5 h-5 text-gray-600" />
                        <h3 className="text-lg font-semibold text-gray-900">Service Details</h3>
                      </div>
                      <span className="text-sm text-gray-500">{issues.length} issues</span>
                    </div>
                    <div className="space-y-3">
                      {issues.map((issue, index) => (
                        <div key={issue.id} className="p-4 bg-white rounded-lg border border-gray-100">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                              <span className="text-gray-700 font-medium">{issue.description}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              {issue.estimatedCost && issue.estimatedCost > 0 && (
                                <span className="text-sm font-medium text-orange-600">
                                  Rs. {issue.estimatedCost.toLocaleString()}
                                </span>
                              )}
                              <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                                {issue.status || 'pending'}
                              </span>
                            </div>
                          </div>
                          {issue.date && (
                            <p className="text-sm text-gray-500 ml-5">
                              Reported: {issue.date}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200 text-center">
                    <FontAwesomeIcon icon={faWrench} className="w-8 h-8 text-yellow-500 mb-2" />
                    <p className="text-yellow-800">No specific issues recorded for this maintenance.</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
                  <button
                    className="flex-1 flex items-center justify-center gap-3 btn btn-secondary py-3"
                    onClick={handleEditClick}
                  >
                    <FontAwesomeIcon icon={faEdit} className="w-4 h-4" />
                    <span className="font-semibold">Edit Maintenance</span>
                  </button>
                  <button
                    className="flex-1 flex items-center justify-center gap-3 btn btn-primary py-3"
                    onClick={() => {
                      setEstimatedCost(totalEstimatedCost);
                      setActualCost(totalEstimatedCost);
                      setCompletionMode(true);
                    }}
                  >
                    <FontAwesomeIcon icon={faCheckCircle} className="w-4 h-4" />
                    <span className="font-semibold">Complete Maintenance</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={faWrench} className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Active Maintenance</h3>
                <p className="text-gray-600 mb-6">There are no ongoing maintenance records for this vehicle.</p>
              </div>
            )}
          </>
        )}

        {/* Edit Mode */}
        {editMode && latestRecord && (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-5 border border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <FontAwesomeIcon icon={faEdit} className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-blue-900">Edit Maintenance Details</h3>
              </div>
              <p className="text-blue-700">Update maintenance information, add new issues, or modify existing ones.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service Center Name
                  </label>
                  <input
                    type="text"
                    value={editForm.shopName}
                    onChange={e => setEditForm(prev => ({ ...prev, shopName: e.target.value }))}
                    className="input w-full"
                    placeholder="Enter service center name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={editForm.date}
                    onChange={e => setEditForm(prev => ({ ...prev, date: e.target.value }))}
                    className="input w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Expected Completion Date
                  </label>
                  <input
                    type="date"
                    value={editForm.expectedEndDate}
                    onChange={e => setEditForm(prev => ({ ...prev, expectedEndDate: e.target.value }))}
                    className="input w-full"
                  />
                </div>
              </div>

              {/* Issues Section */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-medium text-gray-700">
                    Maintenance Issues
                  </label>
                  <button
                    type="button"
                    onClick={addNewIssue}
                    className="btn btn-secondary btn-sm flex items-center gap-2"
                  >
                    <FontAwesomeIcon icon={faPlus} className="w-3 h-3" />
                    Add Issue
                  </button>
                </div>

                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {editForm.issues.map((issue, index) => (
                    <div key={issue.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex justify-between items-start mb-3">
                        <input
                          type="text"
                          value={issue.description}
                          onChange={e => updateIssue(index, 'description', e.target.value)}
                          className="input flex-1 mr-2"
                          placeholder="Issue description"
                        />
                        <button
                          type="button"
                          onClick={() => removeIssue(index)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <FontAwesomeIcon icon={faTrash} className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Reported Date</label>
                          <input
                            type="date"
                            value={issue.date}
                            onChange={e => updateIssue(index, 'date', e.target.value)}
                            className="input text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Estimated Cost (Rs.)</label>
                          <input
                            type="number"
                            value={issue.estimatedCost || 0}
                            onChange={e => updateIssue(index, 'estimatedCost', parseFloat(e.target.value) || 0)}
                            className="input text-sm"
                          />
                        </div>
                      </div>

                      <div className="mt-2">
                        <label className="block text-xs text-gray-600 mb-1">Status</label>
                        <select
                          value={issue.status}
                          onChange={e => updateIssue(index, 'status', e.target.value)}
                          className="input text-sm"
                        >
                          <option value="pending">Pending</option>
                          <option value="in-progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total Estimated Cost */}
                <div className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-orange-900">Total Estimated Cost:</span>
                    <span className="text-xl font-bold text-orange-700">
                      Rs. {editForm.issues.reduce((total, issue) => total + (issue.estimatedCost || 0), 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Edit Actions */}
            <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
              <button 
                className="btn btn-secondary px-6"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary px-6"
                onClick={saveEdit}
              >
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Completion Mode */}
        {completionMode && latestRecord && (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-5 border border-blue-200">
              <div className="flex items-center gap-3 mb-2">
                <FontAwesomeIcon icon={faCheckCircle} className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-blue-900">Complete Maintenance Process</h3>
              </div>
              <p className="text-blue-700">Please provide the final details to complete this maintenance record.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FontAwesomeIcon icon={faReceipt} className="w-4 h-4 mr-2" />
                    Upload Bill
                  </label>
                  <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                    <FontAwesomeIcon icon={faFileInvoiceDollar} className="w-8 h-8 text-gray-400 mb-3" />
                    <input 
                      type="file" 
                      onChange={handleFileUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      accept="image/*,.pdf"
                    />
                    <p className="text-sm text-gray-600">
                      {billImage ? billImage.name : "Click to upload bill (Image or PDF)"}
                    </p>
                  </div>
                  {billPreview && (
                    <div className="mt-2">
                      <p className="text-sm text-gray-600 mb-2">Bill Preview:</p>
                      <Image 
                        src={billPreview} 
                        alt="Bill preview" 
                        className="max-w-full h-32 object-contain border rounded"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Actual Service Cost
                  </label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border border-orange-200">
                      <span className="text-orange-700 font-medium">Estimated Cost:</span>
                      <span className="text-lg font-bold text-orange-700">
                        Rs. {estimatedCost.toLocaleString()}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">Rs.</span>
                        <input
                          type="number"
                          value={actualCost || ""}
                          onChange={e => setActualCost(parseFloat(e.target.value) || 0)}
                          className="input w-full pl-10"
                          placeholder="Enter final cost"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditingCost(!editingCost)}
                        className="btn btn-secondary whitespace-nowrap"
                      >
                        <FontAwesomeIcon icon={faEdit} className="w-4 h-4 mr-2" />
                        Edit Cost
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Completion Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                    className="input w-full"
                  />
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Service Center:</span>
                      <span className="font-medium">{latestRecord.shopName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Start Date:</span>
                      <span className="font-medium">{latestRecord.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Services Performed:</span>
                      <span className="font-medium">{issues.length}</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-200 pt-2">
                      <span className="text-gray-600 font-medium">Estimated Total:</span>
                      <span className="font-bold text-orange-600">Rs. {estimatedCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-t border-gray-200 pt-2">
                      <span className="text-gray-600 font-medium">Actual Total:</span>
                      <span className="font-bold text-green-600">Rs. {actualCost.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action */}
            <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
              <button 
                className="btn btn-secondary px-6 flex items-center"
                onClick={handleCancelCompletion}
              >
                Cancel
              </button>
              <button
                className="btn btn-primary px-6 flex items-center"
                onClick={() => {
                  onComplete({
                    ...latestRecord,
                    status: "completed",
                    actualCost: actualCost || 0,
                    expectedEndDate: endDate || new Date().toISOString().split('T')[0],
                    billImage: billImage ? URL.createObjectURL(billImage) : undefined,
                    endDate: endDate || new Date().toISOString().split('T')[0],
                  });
                  handleCancelCompletion();
                  onClose();
                }}
                disabled={!actualCost || !endDate}
              >
                <FontAwesomeIcon icon={faCheckCircle} className="w-4 h-4 mr-2" />
                Complete Maintenance
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}