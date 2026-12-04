"use client";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSave, faCamera, faChevronLeft, faChevronRight
} from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";

import {
  Vehicle,
  COLORS,
  BODY_TYPES,
  FUEL_TYPES,
  YEARS,
  FEATURE_OPTIONS,
  CAR_MAKES,
} from "@/lib/vehicleConfig";

interface VehicleFormProps {
  formData: Vehicle;
  updateField: <K extends keyof Vehicle>(field: K, value: Vehicle[K]) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  mode?: "create" | "edit";
  onCancel?: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function VehicleForm({
  formData,
  updateField,
  currentStep,
  setCurrentStep,
  mode = "create",
  onCancel,
  onSubmit
}: VehicleFormProps) {
  const router = useRouter();

  const handleFeatureToggle = (f: string) =>
    updateField("features", formData.features.includes(f) ? formData.features.filter(x => x !== f) : [...formData.features, f]);

  const calculateRates = (val: number, field: "DailyRate" | "WeeklyRate" | "MonthlyRate") => {
    let daily = 0, weekly = 0, monthly = 0;
    const selfOwnedMultiplier = formData.ownershipType === "self" ? 1 : 0.7;

    if (field === "DailyRate") { 
      daily = val; 
      weekly = val * 7 * 0.9 * selfOwnedMultiplier; 
      monthly = val * 30 * 0.8 * selfOwnedMultiplier; 
    }
    else if (field === "WeeklyRate") { 
      weekly = val; 
      daily = val / 7; 
      monthly = (val / 7) * 30 * 0.8 * selfOwnedMultiplier; 
    }
    else { 
      monthly = val; 
      daily = val / 30; 
      weekly = (val / 30) * 7 * 0.9 * selfOwnedMultiplier; 
    }

    updateField("dailyRate", daily);
    updateField("weeklyRate", weekly);
    updateField("monthlyRate", monthly);
  };

  const InputField = ({ label, icon, children }: { label: string; icon?: any; children: React.ReactNode }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-500 mb-2">
        {label}
      </label>
      {children}
    </div>
  );

  const nextStep = () => setCurrentStep(Math.min(currentStep + 1, 3));
  const prevStep = () => setCurrentStep(Math.max(currentStep - 1, 1));

  const stepTitles = ["Basic Information", "Vehicle Details", "Media & Status"];
  const stepDescriptions = [
    "Provide the basic details about your vehicle",
    "Add specifications and features of your vehicle",
    "Upload images and set availability status"
  ];
  
  const progressMap = {
    1: 18,
    2: 50,
    3: 100,
  };

  return (
    <div className={mode === "create" ? "min-h-screen bg-gray-50 py-4 px-4" : "w-full p-5"}>
      <div className={mode === "create" ? "w-full mx-auto" : "w-full"}>
        {/* Progress Header */}
        {mode === "create" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-2">
            <div className="relative flex justify-between items-center mb-2">
              {([1, 2, 3] as const).map((step, index) => (
                <div key={step} className="flex flex-col items-center flex-1 relative z-10">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 font-semibold text-lg transition-all duration-300
                      ${currentStep >= step
                        ? "bg-secondary border-transparent text-white"
                        : "bg-white border-gray-300 text-gray-400"
                      }`}
                  >
                    {step}
                  </div>
                  <span className="text-xs font-medium text-gray-600 mt-1 text-center">
                    {stepTitles[index]}
                  </span>
                </div>
              ))}
              <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-200"></div>
              <div
                className="absolute top-6 left-0 h-0.5 bg-secondary transition-all duration-300"
                style={{ width: `${progressMap[currentStep as keyof typeof progressMap]}%` }}
              ></div>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {stepTitles[currentStep - 1]}
              </h2>
              <p className="text-gray-600 text-sm">
                {stepDescriptions[currentStep - 1]}
              </p>
            </div>
          </div>
        )}

        {/* Form Content */}
        <div className={mode === "create" ? "bg-white rounded-xl shadow-sm border border-gray-200 p-6" : "w-full"}>
          <form onSubmit={onSubmit} className="space-y-6">
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <InputField label="Body Type">
                    <select
                      value={formData.bodyType}
                      onChange={e => updateField("bodyType", e.target.value)}
                      className="input focus:border-transparent"
                      required
                    >
                      <option value="">Select Body Type</option>
                      {BODY_TYPES.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </InputField>

                  <InputField label="Make">
                    <select
                      value={formData.make}
                      onChange={e => {
                        updateField("make", e.target.value);
                        updateField("model", "");
                      }}
                      className="input focus:border-transparent"
                      required
                    >
                      <option value="">Select Make</option>
                      {Object.keys(CAR_MAKES).map(make => (
                        <option key={make} value={make}>{make}</option>
                      ))}
                    </select>
                  </InputField>

                  <InputField label="Model">
                    <select
                      value={formData.model}
                      onChange={e => updateField("model", e.target.value)}
                      className="input focus:border-transparent disabled:bg-gray-100"
                      disabled={!formData.make}
                      required
                    >
                      <option value="">Select Model</option>
                      {formData.make && CAR_MAKES[formData.make]?.map(model => (
                        <option key={model} value={model}>{model}</option>
                      ))}
                    </select>
                  </InputField>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <InputField label="Year">
                    <select
                      value={formData.year}
                      onChange={e => updateField("year", +e.target.value)}
                      className="input focus:border-transparent"
                    >
                      {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                  </InputField>

                  <InputField label="Color">
                    <select
                      value={formData.color}
                      onChange={e => updateField("color", e.target.value)}
                      className="input focus:border-transparent"
                    >
                      <option value="">Select color</option>
                      {COLORS.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </InputField>

                  <InputField label="Mileage">
                    <input
                      type="number"
                      value={formData.mileage}
                      onChange={e => updateField("mileage", +e.target.value)}
                      className="input focus:border-transparent"
                    />
                  </InputField>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <InputField label="License Plate">
                    <input
                      value={formData.licensePlate}
                      onChange={e => updateField("licensePlate", e.target.value)}
                      className="input focus:border-transparent"
                      required
                    />
                  </InputField>

                  <InputField label="VIN Number">
                    <input
                      value={formData.vin}
                      onChange={e => updateField("vin", e.target.value.toUpperCase())}
                      className="input focus:border-transparent"
                      maxLength={17}
                    />
                  </InputField>
                </div>
              </div>
            )}

            {/* Step 2: Vehicle Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                {/* Ownership Type */}
                <InputField label="Vehicle Ownership">
                  <div className="flex w-full max-w-md border border-gray-300 rounded-lg overflow-hidden">
                    {[
                      { key: "self", label: "Self Owned", desc: "Higher rates (100%)" },
                      { key: "third-party", label: "Third Party", desc: "Lower rates (50%)" }
                    ].map(option => (
                      <button
                        key={option.key}
                        type="button"
                        onClick={() => updateField("ownershipType", option.key as "self" | "third-party")}
                        className={`flex-1 px-4 py-2 text-center text-sm transition 
                          ${formData.ownershipType === option.key
                            ? "bg-gradient text-white font-medium"
                            : "bg-gray-50 text-gray-500 hover:bg-gray-100"}`}
                      >
                        {option.label}
                        <div className="text-xs">{option.desc}</div>
                      </button>
                    ))}
                  </div>
                </InputField>

                {/* Show Owner Details ONLY if Third Party */}
                {formData.ownershipType === "third-party" && (
                  <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200 space-y-6">
                    <h3 className="text-lg font-semibold text-gray-800">Car Owner Details</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <InputField label="Owner Name">
                        <input
                          type="text"
                          value={formData.ownerName || ""}
                          onChange={e => updateField("ownerName", e.target.value)}
                          className="input focus:border-transparent"
                          placeholder="Enter owner's full name"
                        />
                      </InputField>

                      <InputField label="Owner Contact Number">
                        <input
                          type="text"
                          value={formData.ownerContact || ""}
                          onChange={e => updateField("ownerContact", e.target.value)}
                          className="input focus:border-transparent"
                          placeholder="e.g. +92 300 1234567"
                        />
                      </InputField>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <InputField label="CNIC / ID Number">
                        <input
                          type="text"
                          value={formData.ownerCNIC || ""}
                          onChange={e => updateField("ownerCNIC", e.target.value)}
                          className="input focus:border-transparent"
                          placeholder="Enter CNIC / ID"
                        />
                      </InputField>

                      <InputField label="Address">
                        <input
                          type="text"
                          value={formData.ownerAddress || ""}
                          onChange={e => updateField("ownerAddress", e.target.value)}
                          className="input focus:border-transparent"
                          placeholder="Enter owner's address"
                        />
                      </InputField>
                    </div>
                  </div>
                )}

                {/* Rates */}
                <div className="grid md:grid-cols-3 gap-4">
                  {(["dailyRate", "weeklyRate", "monthlyRate"] as const).map((field, i) =>
                    <InputField key={field} label={field.replace("Rate", " Rate").replace(/^./, c => c.toUpperCase())}>
                      <div className="relative">
                        <input
                          type="number"
                          value={formData[field]}
                          onChange={e => calculateRates(+e.target.value, field === "dailyRate" ? "DailyRate" : field === "weeklyRate" ? "WeeklyRate" : "MonthlyRate")}
                          className="input focus:border-transparent pr-20"
                          min="0"
                          step="0.01"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500 font-medium">
                          {formData.ownershipType === "self" ? "100%" : "50%"}
                        </div>
                      </div>
                    </InputField>
                  )}
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <InputField label="Fuel Type">
                    <select value={formData.fuelType} onChange={e => updateField("fuelType", e.target.value)} className="input focus:border-transparent" >
                     {FUEL_TYPES.map(t => <option key={t} value={t}>{t}</option>)} </select>
                  </InputField> 
                  <InputField label="Transmission">
                    <select value={formData.transmission} onChange={e => updateField("transmission", e.target.value as "automatic" | "manual")} className="input focus:border-transparent" >
                      <option value="automatic">Automatic</option>
                      <option value="manual">Manual</option>
                    </select> 
                  </InputField>
                  <InputField label="Seats">
                    <input type="number" value={formData.seats} onChange={e => updateField("seats", +e.target.value)} className="input focus:border-transparent" min="1" max="20" />
                  </InputField> 
                </div>

                {/* Insurance Information */}
                <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
                  <label className="flex items-center space-x-3 cursor-pointer mb-4">
                    <input type="checkbox" checked={formData.hasInsurance} onChange={e => updateField("hasInsurance", e.target.checked)} className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                    <span className="font-semibold text-gray-800"> Vehicle has insurance </span>
                  </label>
                  {formData.hasInsurance &&
                    (<div className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <InputField label="Insurance Provider">
                          <input value={formData.insuranceProvider || ""} onChange={e => updateField("insuranceProvider", e.target.value)} className="input" placeholder="Enter provider name" />
                        </InputField>
                        <InputField label="Policy Number">
                          <input value={formData.insurancePolicyNumber || ""} onChange={e => updateField("insurancePolicyNumber", e.target.value)} className="input" placeholder="Enter policy number" />
                        </InputField>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6"> 
                        {(["registrationDate", "insuranceExpiry"] as (keyof Vehicle)[]).map(f => (
                          <InputField key={f} label={f === "registrationDate" ? "Registration Date" : "Insurance Expiry"} >
                            <input type="date" value={formData[f] as string} onChange={e => updateField(f, e.target.value)} className="input" />
                          </InputField>
                        ))}
                      </div>
                    </div>)}
                </div>

                <InputField label="Features & Amenities">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {FEATURE_OPTIONS.map(f => <label key={f} className="flex items-center space-x-2 p-2 hover:bg-gray-50 rounded">
                      <input type="checkbox" checked={formData.features.includes(f)} onChange={() => handleFeatureToggle(f)} className="w-4 h-4 text-primary rounded focus:ring-blue-500" />
                      <span className="text-sm text-gray-500">{f}</span>
                    </label>)}
                  </div>
                </InputField>
              </div>
            )}

            {/* Step 3: Media & Status */}
            {currentStep === 3 && (
              <div className="space-y-6">
                {/* Vehicle Images */}
                <InputField label="Upload Vehicle Images">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { key: "frontImage", label: "Front Image" },
                      { key: "backImage", label: "Back Image" },
                      { key: "leftImage", label: "Left Side" },
                      { key: "rightImage", label: "Right Side" },
                    ].map(({ key, label }) => (
                      <div key={key} className="space-y-2">
                        <span className="text-sm font-medium text-gray-500">{label}</span>
                        <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-4 text-center transition-colors">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={e => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              updateField(key as keyof Vehicle, file as any);
                            }}
                            className="hidden"
                            id={key}
                          />
                          <label htmlFor={key} className="cursor-pointer block">
                            {formData[key as keyof Vehicle] ? (
                              <div className="relative group">
                                <img
                                  src={URL.createObjectURL(formData[key as keyof Vehicle] as any)}
                                  alt={label}
                                  className="w-full h-28 object-cover rounded"
                                />
                                <button
                                  type="button"
                                  onClick={() => updateField(key as keyof Vehicle, undefined as any)}
                                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                  ×
                                </button>
                              </div>
                            ) : (
                              <>
                                <FontAwesomeIcon
                                  icon={faCamera}
                                  className="text-2xl text-gray-400 mb-2"
                                />
                                <div className="text-gray-600 text-sm">Click to upload</div>
                              </>
                            )}
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </InputField>

                {/* Vehicle Video */}
                <InputField label="Upload Vehicle Video (Optional)">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <input
                      type="file"
                      accept="video/*"
                      onChange={e => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        updateField("video" as keyof Vehicle, file as any);
                      }}
                      className="hidden"
                      id="video-upload"
                    />
                    <label htmlFor="video-upload" className="cursor-pointer block">
                      <FontAwesomeIcon
                        icon={faCamera}
                        className="text-3xl text-gray-400 mb-3"
                      />
                      <div className="text-gray-600 font-medium">Click to upload video</div>
                    </label>
                  </div>

                  {formData.video && (
                    <div className="mt-4 relative group w-full max-w-md">
                      <video
                        src={URL.createObjectURL(formData.video as any)}
                        controls
                        className="w-full rounded-lg border"
                      />
                      <button
                        type="button"
                        onClick={() => updateField("video" as keyof Vehicle, undefined as any)}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        ×
                      </button>
                    </div>
                  )}
                </InputField>

                {/* Status */}
                <InputField label="Status">
                  <select
                    value={formData.status}
                    onChange={e => updateField("status", e.target.value as "available" | "rented" | "maintenance")}
                    className="input"
                  >
                    <option value="available">Available</option>
                    <option value="rented">Rented</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </InputField>
              </div>
            )}

            {/* Form Actions */}
            <div className="flex justify-between pt-8 border-t border-gray-200">
              {currentStep === 1 ? (
                <button
                  type="button"
                  onClick={onCancel || (() => router.push("/inventory"))}
                  className="btn btn-secondary"
                >
                  <FontAwesomeIcon icon={faChevronLeft} className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <button
                  type="button"
                  onClick={prevStep}
                  className="px-8 py-3 rounded-lg flex items-center gap-2 font-medium btn btn-secondary"
                >
                  <FontAwesomeIcon icon={faChevronLeft} className="w-4 h-4" />
                  Previous
                </button>
              )}

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="btn btn-primary flex items-center gap-2"
                >
                  Next
                  <FontAwesomeIcon icon={faChevronRight} className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="btn btn-primary flex items-center gap-2"
                >
                  <FontAwesomeIcon icon={faSave} className="w-4 h-4" />
                  {mode === "create" ? "Save" : "Update Vehicle"}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}