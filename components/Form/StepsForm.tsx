// components/MultiStepForm.tsx
"use client";
import { useState, useCallback, ReactNode } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight, faSave, faTimes } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";

export interface StepConfig {
  title: string;
  description: string;
  component: ReactNode;
}

export interface MultiStepFormProps {
  // Core configuration
  steps: StepConfig[];
  currentStep: number;
  setCurrentStep: (step: number) => void;
  onSubmit: (e: React.FormEvent) => void;
  
  // Styling and layout
  mode?: "create" | "edit";
  variant?: "modal" | "page" | "embedded";
  
  // Content
  title?: string;
  submitText?: string;
  
  // Actions
  onCancel?: () => void;
  onBack?: () => void;
  
  // Progress customization
  progressMap?: Record<number, number>;
  showStepNumbers?: boolean;
}

export default function StepsForm({
  steps,
  currentStep,
  setCurrentStep,
  onSubmit,
  mode = "create",
  variant = "page",
  title,
  submitText,
  onCancel,
  onBack,
  progressMap,
  showStepNumbers = true
}: MultiStepFormProps) {
  const router = useRouter();
  
  // Calculate progress if not provided
  const calculatedProgressMap = progressMap || Object.fromEntries(
    steps.map((_, index) => [index + 1, ((index + 1) / steps.length) * 100])
  );

  const nextStep = () => setCurrentStep(Math.min(currentStep + 1, steps.length));
  const prevStep = () => setCurrentStep(Math.max(currentStep - 1, 1));

  const progressPercentage = calculatedProgressMap[currentStep] || 0;

  // Base form content
  const FormContent = (
    <div className={variant === "page" ? "min-h-screen bg-gray-50 py-4 px-4" : "w-full"}>
      <div className={variant === "page" ? "w-full mx-auto" : "w-full"}>
        {/* Progress Header */}
        {variant !== "embedded" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-2">
            <div className="relative flex justify-between items-center mb-2">
              {steps.map((_, index) => {
                const stepNumber = index + 1;
                return (
                  <div key={stepNumber} className="flex flex-col items-center flex-1 relative z-10">
                    {showStepNumbers && (
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center border-2 font-semibold text-lg transition-all duration-300
                          ${currentStep >= stepNumber
                            ? "bg-secondary border-transparent text-white"
                            : "bg-white border-gray-300 text-gray-400"
                          }`}
                      >
                        {stepNumber}
                      </div>
                    )}
                    <span className="text-xs font-medium text-gray-600 mt-1 text-center">
                      {steps[index].title}
                    </span>
                  </div>
                );
              })}
              <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-200"></div>
              <div
                className="absolute top-6 left-0 h-0.5 bg-secondary transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {steps[currentStep - 1]?.title}
              </h2>
              <p className="text-gray-600 text-sm">
                {steps[currentStep - 1]?.description}
              </p>
            </div>
          </div>
        )}

        {/* Form Content */}
        <div className={variant === "page" ? "bg-white rounded-xl shadow-sm border border-gray-200 p-6" : "w-full"}>
          <form onSubmit={onSubmit} className="space-y-6">
            {/* Current Step Component */}
            {steps[currentStep - 1]?.component}

            {/* Form Actions */}
            <div className="flex justify-between pt-8 border-t border-gray-200">
              {currentStep === 1 ? (
                <button
                  type="button"
                  onClick={onBack || onCancel || (() => router.back())}
                  className="btn btn-secondary flex items-center gap-2"
                >
                  <FontAwesomeIcon icon={faChevronLeft} className="w-4 h-4" />
                  {variant === "modal" ? "Cancel" : "Back"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={prevStep}
                  className="btn btn-secondary flex items-center gap-2"
                >
                  <FontAwesomeIcon icon={faChevronLeft} className="w-4 h-4" />
                  Previous
                </button>
              )}

              {currentStep < steps.length ? (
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
                  {submitText || (mode === "create" ? "Save" : "Update")}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );

  // Wrap in modal if variant is modal
  if (variant === "modal") {
    return (
      <div onClick={onCancel} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-gray-100 z-10"
        >
          <FontAwesomeIcon icon={faTimes} className="w-5 h-5" />
        </button>
        <div 
          onClick={(e) => e.stopPropagation()} 
          className="bg-white rounded-xl shadow-lg w-full max-w-4xl relative overflow-y-auto max-h-[90vh] scrollbar-hide"
        >
          {title && (
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
            </div>
          )}
          {FormContent}
        </div>
      </div>
    );
  }

  return FormContent;
}