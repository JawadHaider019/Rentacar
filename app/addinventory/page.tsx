"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import VehicleForm from "@/components/Vehicle/AddVehicleForm";
import { Vehicle, initialFormData } from "@/lib/vehicleConfig";
import { useRental } from "@/components/Providers/RentalContext";

export default function AddVehicle() {
  const [formData, setFormData] = useState<Vehicle>(initialFormData);
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();
  const { addVehicle } = useRental();

  const updateField = <K extends keyof Vehicle>(field: K, value: Vehicle[K]) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addVehicle(formData);
    router.push("/inventory");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">
        <VehicleForm
          formData={formData}
          updateField={updateField}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          mode="create"
          onCancel={() => router.push("/inventory")}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}
