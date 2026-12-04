"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from 'next/image';
import {
  faUser, faPhone, faEnvelope, faCalendar, faMapMarkerAlt,
  faChevronLeft, faChevronRight, faSave, faCreditCard, faTimes,
  faIdCard, faCar, faVideo, faCamera, faTachometerAlt,
  faUserShield, faUpload, faMapMarkedAlt
} from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState, useCallback, useMemo } from "react";
import { BookingData } from "@/lib/BookingData";
import { driversData, Driver } from "@/lib/DriversData";

interface VehicleBookingProps {
  formData: BookingData;
  updateField: <K extends keyof BookingData>(field: K, value: BookingData[K]) => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  mode?: "create" | "edit";
  onCancel?: () => void;
  onSubmit: (e: React.FormEvent) => void;
  vehicleName?: string;
  dailyRate?: number;
  weeklyRate?: number;
  monthlyRate?: number;
  driverRate?: number;
  selectedVehicle?: {
    id: string;
    name: string;
    dailyRate: number;
    weeklyRate?: number;
    monthlyRate?: number;
    driverRate?: number;
    destinationLocation: string;
  };
}

// Common suggestions data
const COMMON_NAMES = ["Ali", "Ahmed", "Hassan", "Usman", "Bilal", "Zain", "Omar", "Yusuf"];
const COMMON_EMAILS = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com"];
const COMMON_PHONES = ["03335181898", "03335431832", "033351239842", "03335183422", "03335123456"];
const COMMON_LOCATIONS = ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad", "Peshawar"];
const COMMON_CNIC = [
  "37201-6789012-3",
  "38201-2109876-5",
  "49012-1132874-1",
  "49010-8273222-2",
];


export default function VehicleBooking({
  formData,
  updateField,
  currentStep,
  setCurrentStep,
  mode = "create",
  onCancel,
  onSubmit,
  vehicleName,
  dailyRate = 0,
  weeklyRate = 0,
  monthlyRate = 0,
  driverRate = 0,
  selectedVehicle,
}: VehicleBookingProps) {
  const [cnicFrontPreview, setCnicFrontPreview] = useState<string | null>(null);
  const [cnicBackPreview, setCnicBackPreview] = useState<string | null>(null);
  const [vehicleVideo, setVehicleVideo] = useState<File | null>(null);
  const [vehiclePhotos, setVehiclePhotos] = useState<File[]>([]);

  // Suggestions state
  const [nameSuggestions, setNameSuggestions] = useState<string[]>([]);
  const [emailSuggestions, setEmailSuggestions] = useState<string[]>([]);
  const [phoneSuggestions, setPhoneSuggestions] = useState<string[]>([]);
  const [locationSuggestions, setLocationSuggestions] = useState<string[]>([]);
  const [showNameSuggestions, setShowNameSuggestions] = useState(false);
  const [showEmailSuggestions, setShowEmailSuggestions] = useState(false);
  const [showPhoneSuggestions, setShowPhoneSuggestions] = useState(false);
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);
  const [cnicSuggestions, setCnicSuggestions] = useState<string[]>([]);
  const [showCnicSuggestions, setShowCnicSuggestions] = useState(false);


  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const nextStep = () => setCurrentStep(Math.min(currentStep + 1, 3));
  const prevStep = () => setCurrentStep(Math.max(currentStep - 1, 1));

  const stepTitles = ["Personal Information", "Vehicle Condition", "Booking & Payment"];
  const stepDescriptions = [
    "Enter your personal information and upload CNIC",
    "Document vehicle condition before rental",
    "Select rental type, duration and payment method",
  ];

  const progressMap = { 1: 18, 2: 50, 3: 100 };

  // Optimized handlers with useCallback
  const handleCnicFrontUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      updateField("cnicFront", file);
      const previewUrl = URL.createObjectURL(file);
      setCnicFrontPreview(previewUrl);
    }
  }, [updateField]);

  const handleCnicBackUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      updateField("cnicBack", file);
      const previewUrl = URL.createObjectURL(file);
      setCnicBackPreview(previewUrl);
    }
  }, [updateField]);

  const handleVehicleVideoUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVehicleVideo(file);
      updateField("vehicleConditionVideo", file);
    }
  }, [updateField]);

  const handleVehiclePhotosUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setVehiclePhotos(prev => [...prev, ...files]);
      updateField("vehicleConditionPhotos", [...(formData.vehicleConditionPhotos || []), ...files]);
    }
  }, [formData.vehicleConditionPhotos, updateField]);

  // Name suggestions handler
  const handleNameChange = useCallback((value: string) => {
    updateField("fullName", value);

    if (value.length > 1) {
      const filtered = COMMON_NAMES.filter(name =>
        name.toLowerCase().includes(value.toLowerCase())
      );
      setNameSuggestions(filtered);
      setShowNameSuggestions(filtered.length > 0);
    } else {
      setShowNameSuggestions(false);
    }
  }, [updateField]);


  // Email suggestions handler
  const handleEmailChange = useCallback((value: string) => {
    updateField("email", value);

    if (value.includes('@')) {
      const [localPart, domainPart] = value.split('@');
      if (domainPart) {
        const filtered = COMMON_EMAILS.filter(domain =>
          domain.startsWith(domainPart)
        );
        setEmailSuggestions(filtered.map(domain => `${localPart}@${domain}`));
        setShowEmailSuggestions(filtered.length > 0);
      } else {
        setShowEmailSuggestions(false);
      }
    } else {
      setShowEmailSuggestions(false);
    }
  }, [updateField]);

  // phone suggestions handler
  const handlePhoneChange = useCallback((value: string) => {
    updateField("phone", value);

    if (value.length > 1) {
      const filtered = COMMON_PHONES.filter(phone =>
        phone.toLowerCase().includes(value.toLowerCase())
      );
      setPhoneSuggestions(filtered);
      setShowPhoneSuggestions(filtered.length > 0);
    } else {
      setShowPhoneSuggestions(false);
    }
  }, [updateField]);

  // CNIC suggestions handler
  const handleCnicChange = useCallback((value: string) => {
    updateField("cnicNumber", value);

    if (value.length > 1) {
      const filtered = COMMON_CNIC.filter(cnic =>
        cnic.includes(value)
      );
      setCnicSuggestions(filtered);
      setShowCnicSuggestions(filtered.length > 0);
    } else {
      setShowCnicSuggestions(false);
    }
  }, [updateField]);

  // Location suggestions handler
  const handleLocationChange = useCallback((value: string) => {
    updateField("destinationLocation", value);

    if (value.length > 1) {
      const filtered = COMMON_LOCATIONS.filter(location =>
        location.toLowerCase().includes(value.toLowerCase())
      );
      setLocationSuggestions(filtered);
      setShowLocationSuggestions(filtered.length > 0);
    } else {
      setShowLocationSuggestions(false);
    }
  }, [updateField]);

  // Select suggestion
  const selectSuggestion = useCallback((field: 'name' | 'email' | 'phone' | 'location' | 'cnic', value: string) => {
    switch (field) {
      case 'name':
        updateField("fullName", value);
        setShowNameSuggestions(false);
        break;
      case 'email':
        updateField("email", value);
        setShowEmailSuggestions(false);
        break;
      case 'phone':
        updateField("phone", value);
        setShowPhoneSuggestions(false);
        break;
      case 'location':
        updateField("destinationLocation", value);
        setShowLocationSuggestions(false);
        break;
      case 'cnic':
        updateField("cnicNumber", value);
        setShowCnicSuggestions(false);
        break;
    }
  }, [updateField]);

  const InputField = useCallback(({
    label,
    icon,
    children,
    suggestions = [],
    showSuggestions = false,
    onSuggestionSelect
  }: {
    label: string;
    icon?: any;
    children: React.ReactNode;
    suggestions?: string[];
    showSuggestions?: boolean;
    onSuggestionSelect?: (suggestion: string) => void;
  }) => (
    <div className="relative">
      <label className="block text-sm font-semibold text-gray-600 mb-1 flex items-center gap-2">
        {icon && <FontAwesomeIcon icon={icon} className="text-gray-400 w-4 h-4" />}
        {label}
      </label>
      {children}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
              onClick={() => onSuggestionSelect?.(suggestion)}
            >
              {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  ), []);

  const FileUpload = useCallback(({ label, accept, onChange, preview }: {
    label: string;
    accept: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    preview?: string | null;
  }) => (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
      <input
        type="file"
        accept={accept}
        onChange={onChange}
        className="hidden"
        id={label.replace(/\s+/g, '-').toLowerCase()}
      />
      <label htmlFor={label.replace(/\s+/g, '-').toLowerCase()} className="cursor-pointer">
        <FontAwesomeIcon icon={faUpload} className="text-gray-400 w-6 h-6 mb-2" />
        <p className="text-sm font-medium text-gray-600">{label}</p>
        <p className="text-xs text-gray-500 mt-1">Click to upload</p>
      </label>
      {preview && (
        <div className="mt-2">
          <Image src={preview} alt="Preview" 
            width={10}
  height={10}
          className="max-h-32 mx-auto rounded" />
        </div>
      )}
    </div>
  ), []);

  return (
    <div onClick={onCancel} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <button
        onClick={onCancel}
        className="absolute top-4 right-4 text-gray-100 z-10"
      >
        <FontAwesomeIcon icon={faTimes} className="w-5 h-5" />
      </button>
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-xl shadow-lg w-full max-w-4xl relative overflow-y-auto max-h-[90vh] scrollbar-hide">
        <div className="w-full p-5">
          {/* Modal Header */}
          {vehicleName && (
            <div className="mb-4 text-center">
              <h2 className="text-xl font-semibold">{`Booking: ${vehicleName}`}</h2>
            </div>
          )}

          {/* Progress Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-4">
            <div className="relative flex justify-between items-center mb-3">
              {([1, 2, 3] as const).map((step, index) => (
                <div key={step} className="flex flex-col items-center flex-1 relative z-10">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 font-semibold text-sm transition-all duration-300
                      ${currentStep >= step
                        ? "bg-secondary border-transparent text-white"
                        : "bg-white border-gray-300 text-gray-400"
                      }`}
                  >
                    {step}
                  </div>
                  <span className="text-xs font-medium text-gray-600 mt-1 text-center">{stepTitles[index]}</span>
                </div>
              ))}
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200"></div>
              <div
                className="absolute top-5 left-0 h-0.5 bg-secondary transition-all duration-300"
                style={{ width: `${progressMap[currentStep as keyof typeof progressMap]}%` }}
              ></div>
            </div>
            <div className="text-center">
              <h2 className="text-lg font-semibold text-gray-900 mb-1">{stepTitles[currentStep - 1]}</h2>
              <p className="text-gray-600 text-sm">{stepDescriptions[currentStep - 1]}</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            {/* Step 1: Personal Information with CNIC */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <InputField
                    label="Full Name"
                    icon={faUser}
                    suggestions={nameSuggestions}
                    showSuggestions={showNameSuggestions}
                    onSuggestionSelect={(suggestion) => selectSuggestion('name', suggestion)}
                  >
                    <input
                      value={formData.fullName}
                      onChange={e => handleNameChange(e.target.value)}
                      className="input"
                      placeholder="Enter your name"
                      required
                    />
                  </InputField>

                  <InputField
                    label="Email"
                    icon={faEnvelope}
                    suggestions={emailSuggestions}
                    showSuggestions={showEmailSuggestions}
                    onSuggestionSelect={(suggestion) => selectSuggestion('email', suggestion)}
                  >
                    <input
                      type="email"
                      value={formData.email}
                      onChange={e => handleEmailChange(e.target.value)}
                      className="input"
                      placeholder="Enter your email"
                      required
                    />
                  </InputField>

                  <InputField label="Phone Number" icon={faPhone}
                    suggestions={phoneSuggestions}
                    showSuggestions={showPhoneSuggestions}
                    onSuggestionSelect={(suggestion) => selectSuggestion('phone', suggestion)}>
                    <input
                      value={formData.phone}
                      onChange={e => handlePhoneChange(e.target.value)}
                      className="input"
                      placeholder="e.g. +92 300 1234567"
                      required
                    />
                  </InputField>

                  <InputField
                    label="CNIC Number"
                    icon={faIdCard}
                    suggestions={cnicSuggestions}
                    showSuggestions={showCnicSuggestions}
                    onSuggestionSelect={(suggestion) => selectSuggestion('cnic', suggestion)}
                  >
                    <input
                      value={formData.cnicNumber}
                      onChange={e => handleCnicChange(e.target.value)}
                      className="input"
                      placeholder="e.g. 12345-6789012-3"
                      required
                    />
                  </InputField>


                </div>

                {/* CNIC Upload Section */}
                <div className="grid md:grid-cols-2 gap-6">
                  <InputField label="CNIC Front Side" icon={faIdCard}>
                    <FileUpload
                      label="Upload CNIC Front"
                      accept="image/*"
                      onChange={handleCnicFrontUpload}
                      preview={cnicFrontPreview}
                    />
                  </InputField>
                  <InputField label="CNIC Back Side" icon={faIdCard}>
                    <FileUpload
                      label="Upload CNIC Back"
                      accept="image/*"
                      onChange={handleCnicBackUpload}
                      preview={cnicBackPreview}
                    />
                  </InputField>
                </div>
              </div>
            )}

            {/* Step 2: Vehicle Condition */}
            {currentStep === 2 && (
              <div className="space-y-6">
                {/* Current Meter Reading */}
                <InputField label="Current Meter Reading (km)" icon={faTachometerAlt}>
                  <input
                    type="number"
                    value={formData.currentMeterReading}
                    onChange={e => updateField("currentMeterReading", parseInt(e.target.value) || 0)}
                    className="input"
                    placeholder="Enter current kilometer reading"
                    required
                  />
                </InputField>

                {/* Meter Reading Image Upload */}
                <InputField label="Upload Meter Reading Image" icon={faCamera}>
                  <FileUpload
                    label="Upload Meter Image"
                    accept="image/*"
                    onChange={e => {
                      const file = e.target.files?.[0] || null;
                      updateField("meterReadingImage", file);
                    }}
                    preview={formData.meterReadingImage ? URL.createObjectURL(formData.meterReadingImage) : null}
                  />
                </InputField>

                {/* Vehicle Condition Video */}
                <InputField label="Vehicle Condition Video" icon={faVideo}>
                  <FileUpload
                    label="Upload Vehicle Condition Video"
                    accept="video/*"
                    onChange={handleVehicleVideoUpload}
                  />
                  {vehicleVideo && (
                    <p className="text-sm text-green-600 mt-2">Video uploaded: {vehicleVideo.name}</p>
                  )}
                </InputField>

                {/* Multiple Defects Section */}
                <div className="space-y-4">
                  <p className="font-semibold text-gray-700">Vehicle Defects / Issues</p>

                  {formData.vehicleDefects.map((defect, index) => (
                    <div key={index} className="p-4 border rounded-lg space-y-2 bg-gray-50">
                      <InputField label={`Defect ${index + 1} Description`}>
                        <input
                          type="text"
                          value={defect.description}
                          onChange={e => {
                            const updatedDefects = [...formData.vehicleDefects];
                            updatedDefects[index].description = e.target.value;
                            updateField("vehicleDefects", updatedDefects);
                          }}
                          className="input"
                          placeholder="Describe the defect or issue"
                          required
                        />
                      </InputField>

                      <InputField label={`Defect ${index + 1} Images`} icon={faCamera}>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={e => {
                            const files = Array.from(e.target.files || []);
                            const updatedDefects = [...formData.vehicleDefects];
                            updatedDefects[index].images = [...updatedDefects[index].images, ...files];
                            updateField("vehicleDefects", updatedDefects);
                          }}
                          className="input"
                        />
                        {defect.images.length > 0 && (
                          <div className="grid grid-cols-3 gap-2 mt-2">
                            {defect.images.map((img: File, i: number) => (
                              <div key={i} className="text-xs text-gray-500 truncate">
                                {img.name}
                              </div>
                            ))}

                          </div>
                        )}
                      </InputField>

                      <button
                        type="button"
                        className="text-red-500 text-sm"
                        onClick={() => {
                          const updatedDefects = formData.vehicleDefects.filter((_, i) => i !== index);
                          updateField("vehicleDefects", updatedDefects);
                        }}
                      >
                        Remove Defect
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    className="btn btn-secondary text-sm mt-2"
                    onClick={() => {
                      const updatedDefects = [
                        ...formData.vehicleDefects,
                        { description: "", images: [] as File[] },
                      ];
                      updateField("vehicleDefects", updatedDefects);
                    }}
                  >
                    + Add Defect
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Booking & Payment */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Driver Type */}
                  <InputField label="Rental Type" icon={faCar}>
                    <select
                      value={formData.driverType}
                      onChange={e =>
                        updateField("driverType", e.target.value as "self-drive" | "ourDriver")
                      }
                      className="input"
                      required
                    >
                      <option value="">Select Type</option>
                      <option value="self-drive">Self Drive</option>
                      <option value="ourDriver">With Our Driver</option>
                    </select>
                  </InputField>

                  {/* Select Driver */}
                  {formData.driverType === "ourDriver" && (
                    <InputField label="Select Driver" icon={faUser}>
                      <select
                        value={formData.driverId}
                        onChange={e => updateField("driverId", e.target.value)}
                        className="input"
                        required
                      >
                        <option value="">Select Driver</option>
                        {driversData
                          .filter(driver => driver.status === "available")
                          .map(driver => (
                            <option key={driver.id} value={driver.id}>
                              {driver.name} ({driver.experienceYears} yrs exp)
                            </option>
                          ))}
                      </select>
                    </InputField>
                  )}
                </div>

                {/* Show selected driver info */}
                {formData.driverType === "ourDriver" && formData.driverId && (
                  <div className="mt-2 p-3 bg-gray-50 rounded border border-gray-200 text-sm">
                    {(() => {
                      const driver = driversData.find(d => d.id === formData.driverId);
                      if (!driver) return <p>Driver info not found.</p>;
                      return (
                        <>
                          <p><strong>Driver Info:</strong></p>
                          <p>Name: {driver.name}</p>
                          <p>Phone: {driver.phone}</p>
                          <p>License: {driver.licenseNumber}</p>
                          <p>Experience: {driver.experienceYears} years</p>
                          <p>Rate: Rs. {driver.dailyRate.toLocaleString()}/day</p>
                        </>
                      );
                    })()}
                  </div>
                )}

                {/* Guarantor Checkbox */}
                <InputField label="Do you have a guarantor?">
                  <input
                    type="checkbox"
                    checked={!!formData.hasGuarantor}
                    onChange={e => updateField("hasGuarantor", e.target.checked)}
                    className="h-4 w-4"
                  />
                </InputField>

                {/* Guarantor Details */}
                {formData.hasGuarantor && (
                  <div className="p-4 bg-gray-50 rounded border border-gray-200 space-y-4">
                    <p className="font-semibold mb-2">Guarantor Info</p>

                    <InputField label="Guarantor Name">
                      <input
                        type="text"
                        value={formData.guarantorName}
                        onChange={e => updateField("guarantorName", e.target.value)}
                        className="input"
                        placeholder="Enter guarantor's name"
                        required
                      />
                    </InputField>

                    <InputField label="Guarantor Phone">
                      <input
                        type="tel"
                        value={formData.guarantorPhone}
                        onChange={e => updateField("guarantorPhone", e.target.value)}
                        className="input"
                        placeholder="e.g. +92 300 1234567"
                        required
                      />
                    </InputField>

                    <InputField label="Guarantor CNIC">
                      <input
                        type="text"
                        value={formData.guarantorCNIC}
                        onChange={e => updateField("guarantorCNIC", e.target.value)}
                        className="input"
                        placeholder="e.g. 12345-6789012-3"
                        required
                      />
                    </InputField>

                    <div className="grid md:grid-cols-2 gap-6">
                      <InputField label="CNIC Front Side" icon={faIdCard}>
                        <FileUpload
                          label="Upload CNIC Front"
                          accept="image/*"
                          onChange={e => {
                            const file = e.target.files?.[0] || null;
                            updateField("guarantorCNICFront", file);
                          }}
                          preview={formData.guarantorCNICFront ? URL.createObjectURL(formData.guarantorCNICFront) : null}
                        />
                      </InputField>
                      <InputField label="CNIC Back Side" icon={faIdCard}>
                        <FileUpload
                          label="Upload CNIC Back"
                          accept="image/*"
                          onChange={e => {
                            const file = e.target.files?.[0] || null;
                            updateField("guarantorCNICBack", file);
                          }}
                          preview={formData.guarantorCNICBack ? URL.createObjectURL(formData.guarantorCNICBack) : null}
                        />
                      </InputField>
                    </div>
                  </div>
                )}

                {/* Start & End Date */}
                <div className="grid md:grid-cols-2 gap-6">
                  <InputField label="Start Date & Time" icon={faCalendar}>
                    <input
                      type="datetime-local"
                      value={formData.startDateTime}
                      onChange={e => updateField("startDateTime", e.target.value)}
                      className="input"
                      required
                    />
                  </InputField>

                  <InputField
                    label="Location"
                    icon={faMapMarkerAlt}
                    suggestions={locationSuggestions}
                    showSuggestions={showLocationSuggestions}
                    onSuggestionSelect={(suggestion) => selectSuggestion('location', suggestion)}
                  >
                    <input
                      type="text"
                      value={formData.destinationLocation}
                      onChange={e => handleLocationChange(e.target.value)}
                      className="input"
                      placeholder="Enter destination location"
                      required
                    />
                  </InputField>
                </div>

                {/* Cost Breakdown */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-800 mb-2">Pricing</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Daily Rate:</span>
                      <span>Rs. {dailyRate.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Weekly Rate:</span>
                      <span>Rs. {weeklyRate.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Monthly Rate:</span>
                      <span>Rs. {monthlyRate.toLocaleString()}</span>
                    </div>

                    {formData.driverType === "ourDriver" && formData.driverId && (
                      (() => {
                        const driver = driversData.find(d => d.id === formData.driverId);
                        if (!driver) return null;
                        return (
                          <div className="flex justify-between">
                            <span>Driver Service:</span>
                            <span>Rs. {driver.dailyRate.toLocaleString()}/day</span>
                          </div>
                        );
                      })()
                    )}
                  </div>
                </div>

                {/* Payment Method */}
                <InputField label="Payment Method" icon={faCreditCard}>
                  <select
                    value={formData.paymentMethod}
                    onChange={e => updateField("paymentMethod", e.target.value)}
                    className="input"
                    required
                  >
                    <option value="">Select Payment Method</option>
                    <option value="cash">Cash</option>
                    <option value="card">Credit/Debit Card</option>
                    <option value="bank">Bank Transfer</option>
                    <option value="jazzcash">JazzCash</option>
                    <option value="easypaisa">EasyPaisa</option>
                  </select>
                </InputField>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={prevStep}
                className={`btn flex items-center gap-2 ${currentStep === 1 ? "opacity-50 cursor-not-allowed" : "btn-secondary"
                  }`}
                disabled={currentStep === 1}
              >
                <FontAwesomeIcon icon={faChevronLeft} className="w-4 h-4" />
                Previous
              </button>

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
                  {mode === "create" ? "Confirm Booking" : "Update Booking"}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}