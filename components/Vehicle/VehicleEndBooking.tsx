"use client";

import { useState, useCallback, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTimes,
  faCalendar,
  faTachometerAlt,
  faFileAlt,
  faMoneyBill,
  faCamera,
  faVideo,
} from "@fortawesome/free-solid-svg-icons";
import { Vehicle } from "@/lib/vehicleConfig";

interface Defect {
  description: string;
  images: File[];
}

// FIX: Make additional properties optional or provide defaults
interface VehicleEndBookingProps {
  vehicle: Vehicle & {
    dailyRate?: number;
    driverRate?: number;
    startDateTime?: string;
    selfDrive?: boolean;
  };
  onEnd: (form: {
    endMeterReading: number;
    meterReadingImage?: File | null;
    vehicleVideo?: File | null;
    vehicleDefects: Defect[];
    notes: string;
    endDateTime: string;
    bill: {
      days: number;
      baseCost: number;
      driverCost: number;
      extraCharges: number;
      total: number;
    };
  }) => void;
  onCancel: () => void;
}

export default function VehicleEndBookingModel({
  vehicle,
  onEnd,
  onCancel,
}: VehicleEndBookingProps) {
  const [endMeterReading, setEndMeterReading] = useState<number>(0);
  const [endDateTime, setEndDateTime] = useState<string>("");
  const [extraCharges, setExtraCharges] = useState<number>(0);
  const [notes, setNotes] = useState<string>("");

  // NEW FIELDS
  const [meterReadingImage, setMeterReadingImage] = useState<File | null>(null);
  const [vehicleVideo, setVehicleVideo] = useState<File | null>(null);
  const [vehicleDefects, setVehicleDefects] = useState<Defect[]>([]);

  // FIX: Provide defaults for missing properties
  const billSummary = useMemo(() => {
    if (!endDateTime) return null;

    const start = new Date(vehicle.startDateTime || new Date().toISOString());
    const end = new Date(endDateTime);
    const diffDays = Math.max(
      1,
      Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
    );

    const baseCost = diffDays * (vehicle.dailyRate || 0);
    const driverCost = (vehicle.selfDrive ?? true)
      ? 0
      : diffDays * (vehicle.driverRate || 0);
    const total = baseCost + driverCost + extraCharges;

    return {
      days: diffDays,
      baseCost,
      driverCost,
      extraCharges,
      total,
    };
  }, [endDateTime, vehicle, extraCharges]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!billSummary) return;

      onEnd({
        endMeterReading,
        meterReadingImage,
        vehicleVideo,
        vehicleDefects,
        notes,
        endDateTime,
        bill: billSummary,
      });
    },
    [
      endMeterReading,
      meterReadingImage,
      vehicleVideo,
      vehicleDefects,
      notes,
      endDateTime,
      billSummary,
      onEnd,
    ]
  );

  return (
    <div
      onClick={onCancel}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <button
        onClick={onCancel}
        className="absolute top-4 right-4 text-gray-100 z-10"
      >
        <FontAwesomeIcon icon={faTimes} className="w-5 h-5" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl shadow-lg w-full max-w-3xl relative overflow-y-auto max-h-[90vh] scrollbar-hide"
      >
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <h2 className="text-xl font-semibold text-center mb-4">
            End Booking – {vehicle.make} {vehicle.model}
          </h2>

          {/* End Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1 flex items-center gap-2">
              <FontAwesomeIcon icon={faCalendar} className="text-gray-400 w-4 h-4" />
              End Date & Time
            </label>
            <input
              type="datetime-local"
              value={endDateTime}
              onChange={(e) => setEndDateTime(e.target.value)}
              className="input"
              required
            />
          </div>

          {/* End Meter Reading */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1 flex items-center gap-2">
              <FontAwesomeIcon icon={faTachometerAlt} className="text-gray-400 w-4 h-4" />
              End Meter Reading (km)
            </label>
            <input
              type="number"
              value={endMeterReading}
              onChange={(e) => setEndMeterReading(parseInt(e.target.value) || 0)}
              className="input"
              placeholder="Enter kilometer reading"
              required
            />
          </div>

          {/* Meter Reading Image Upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1 flex items-center gap-2">
              <FontAwesomeIcon icon={faCamera} className="text-gray-400 w-4 h-4" />
              Upload Meter Reading Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setMeterReadingImage(e.target.files?.[0] || null)}
              className="input"
            />
            {meterReadingImage && (
              <p className="text-sm text-green-600 mt-1">
                Image uploaded: {meterReadingImage.name}
              </p>
            )}
          </div>

          {/* Vehicle Condition Video */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1 flex items-center gap-2">
              <FontAwesomeIcon icon={faVideo} className="text-gray-400 w-4 h-4" />
              Vehicle Condition Video
            </label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVehicleVideo(e.target.files?.[0] || null)}
              className="input"
            />
            {vehicleVideo && (
              <p className="text-sm text-green-600 mt-1">
                Video uploaded: {vehicleVideo.name}
              </p>
            )}
          </div>

          {/* Multiple Defects Section */}
          <div className="space-y-4">
            <p className="font-semibold text-gray-700">
              Vehicle Defects / Issues
            </p>

            {vehicleDefects.map((defect, index) => (
              <div
                key={index}
                className="p-4 border rounded-lg space-y-2 bg-gray-50"
              >
                {/* Defect Description */}
                <input
                  type="text"
                  value={defect.description}
                  onChange={(e) => {
                    const updated = [...vehicleDefects];
                    updated[index].description = e.target.value;
                    setVehicleDefects(updated);
                  }}
                  className="input"
                  placeholder="Describe the defect or issue"
                  required
                />

                {/* Defect Images */}
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    const updated = [...vehicleDefects];
                    updated[index].images = [
                      ...updated[index].images,
                      ...files,
                    ];
                    setVehicleDefects(updated);
                  }}
                  className="input"
                />
                {defect.images.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {defect.images.map((img, i) => (
                      <div
                        key={i}
                        className="text-xs text-gray-500 truncate"
                      >
                        {img.name}
                      </div>
                    ))}
                  </div>
                )}

                {/* Remove Defect */}
                <button
                  type="button"
                  className="text-red-500 text-sm"
                  onClick={() => {
                    setVehicleDefects(vehicleDefects.filter((_, i) => i !== index));
                  }}
                >
                  Remove Defect
                </button>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-secondary text-sm mt-2"
              onClick={() =>
                setVehicleDefects([
                  ...vehicleDefects,
                  { description: "", images: [] },
                ])
              }
            >
              + Add Defect
            </button>
          </div>

          {/* Extra Charges */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1 flex items-center gap-2">
              <FontAwesomeIcon icon={faMoneyBill} className="text-gray-400 w-4 h-4" />
              Extra Charges (Toll, Parking, etc.)
            </label>
            <input
              type="number"
              value={extraCharges}
              onChange={(e) => setExtraCharges(parseInt(e.target.value) || 0)}
              className="input"
              placeholder="Enter extra charges"
            />
          </div>

          {/* Bill Summary */}
          {billSummary && (
            <div className="border-t pt-4">
              <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                <FontAwesomeIcon icon={faMoneyBill} className="text-green-500" />
                Bill Summary
              </h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>Days: {billSummary.days}</li>
                <li>Base Cost (Vehicle): Rs {billSummary.baseCost}</li>
                {!(vehicle.selfDrive ?? true) && (
                  <li>Driver Cost: Rs {billSummary.driverCost}</li>
                )}
                <li>Extra Charges: Rs {billSummary.extraCharges}</li>
                <li className="font-bold text-lg text-gray-900">
                  Total: Rs {billSummary.total}
                </li>
              </ul>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end pt-6 border-t border-gray-200">
            <button type="submit" className="btn btn-primary">
              Confirm & End Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}