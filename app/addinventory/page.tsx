
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import VehicleForm from "@/components/Vehicle/AddVehicleForm";
import { Vehicle, initialFormData } from "@/lib/vehicleConfig";

export default function AddVehicle() {
  const [formData, setFormData] = useState<Vehicle>(initialFormData);
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();

 const updateField = <K extends keyof Vehicle>(field: K, value: Vehicle[K]) => {
  setFormData(prev => ({
    ...prev,
    [field]: value,
  }));
};
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Saving vehicle:", formData);
    // Add your save logic here
  };

  return (
    <VehicleForm
      formData={formData}
      updateField={updateField}
      currentStep={currentStep}
      setCurrentStep={setCurrentStep}
      mode="create"
      onCancel={() => router.push("/inventory")}
      onSubmit={handleSubmit}
    />
  );
}