"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from 'next/image';
import {
  faTimes,
  faGasPump,
  faCog,
  faUsers,
  faRoad,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";
import { Vehicle } from "@/lib/vehicleConfig";

interface VehicleDetailsModalProps {
  show: boolean;
  vehicle: Vehicle | null;
  closeModals: () => void;
  openEditModal?: (vehicle: Vehicle) => void;
  openBookingModal?: (vehicle: Vehicle) => void;
  getStatusColor: (status: string) => string;
  getStatusText: (status: string) => string;
  mode?: "edit" | "booking" | "default"; // 👈 added
}

export default function VehicleDetails({
  show,
  vehicle,
  closeModals,
  openEditModal,
  openBookingModal,
  getStatusColor,
  getStatusText,
  mode = "default",
}: VehicleDetailsModalProps) {
  if (!show || !vehicle) return null;

  return (
    <div
      onClick={closeModals}
      className="fixed inset-0 bg-black/80 bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <button
        onClick={closeModals}
        className="absolute top-2 right-2 text-gray-100"
      >
        <FontAwesomeIcon icon={faTimes} className="w-10 h-10" />
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto scrollbar-hide"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 rounded-t-xl">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
              {vehicle.make} {vehicle.model} {vehicle.year}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 sm:gap-4 mt-2">
            <span
              className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${getStatusColor(
                vehicle.status
              )}`}
            >
              {getStatusText(vehicle.status)}
            </span>
            <span className="text-gray-600 text-sm sm:text-base">
              License: {vehicle.licensePlate}
            </span>
            <span className="text-gray-600 text-sm sm:text-base">
              VIN: {vehicle.vin}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Images */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Vehicle Images
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { key: "frontImage", label: "Front" },
                { key: "backImage", label: "Back" },
                { key: "leftImage", label: "Left Side" },
                { key: "rightImage", label: "Right Side" },
              ].map(({ key, label }) => (
                <div key={key} className="space-y-2">
                  <span className="block text-sm text-gray-600 text-center">
                    {label}
                  </span>
                  <Image
                    src={vehicle[key] || "/car.jpg"}
                    alt={label}
                      width={250}
  height={150}
                    className=" object-cover rounded-lg border"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Video */}
          {vehicle.video && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Vehicle Video
              </h3>
              <div className="w-full max-w-2xl mx-auto">
                <video
                  src={
                    typeof vehicle.video === "string"
                      ? vehicle.video
                      : URL.createObjectURL(vehicle.video as any)
                  }
                  controls
                  className="w-full rounded-lg border"
                />
              </div>
            </div>
          )}

          {/* Info + Specs */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Vehicle Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-600">Make & Model</div>
                  <div className="font-medium">
                    {vehicle.make} {vehicle.model}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Year</div>
                  <div className="font-medium">{vehicle.year}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Body Type</div>
                  <div className="font-medium">{vehicle.bodyType}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Color</div>
                  <div className="font-medium">{vehicle.color}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">License Plate</div>
                  <div className="font-medium">{vehicle.licensePlate}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">VIN Number</div>
                  <div className="font-medium">{vehicle.vin}</div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Specifications
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon
                    icon={faGasPump}
                    className="text-primary w-4 h-4"
                  />
                  <div>
                    <div className="text-sm text-gray-600">Fuel Type</div>
                    <div className="font-medium">{vehicle.fuelType}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon
                    icon={faCog}
                    className="text-primary w-4 h-4"
                  />
                  <div>
                    <div className="text-sm text-gray-600">Transmission</div>
                    <div className="font-medium capitalize">
                      {vehicle.transmission}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon
                    icon={faUsers}
                    className="text-primary w-4 h-4"
                  />
                  <div>
                    <div className="text-sm text-gray-600">Seating Capacity</div>
                    <div className="font-medium">{vehicle.seats} persons</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <FontAwesomeIcon
                    icon={faRoad}
                    className="text-primary w-4 h-4"
                  />
                  <div>
                    <div className="text-sm text-gray-600">Mileage</div>
                    <div className="font-medium">
                      {vehicle.mileage.toLocaleString()} km
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-primary">
                Rs {vehicle.dailyRate.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Per Day</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-xl font-semibold text-gray-900">
                Rs {vehicle.weeklyRate.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Per Week</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-xl font-semibold text-gray-900">
                Rs {vehicle.monthlyRate.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Per Month</div>
            </div>
          </div>

          {/* Features */}
          {vehicle.features.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Features
              </h3>
              <div className="flex flex-wrap gap-2">
                {vehicle.features.map((feature, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Owner Info */}
          {vehicle.ownershipType === "third-party" && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Owner Information
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-gray-600">Owner Name</div>
                  <div className="font-medium">{vehicle.ownerName}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Contact Number</div>
                  <div className="font-medium">{vehicle.ownerContact}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">CNIC/ID Number</div>
                  <div className="font-medium">{vehicle.ownerCNIC}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Address</div>
                  <div className="font-medium">{vehicle.ownerAddress}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 rounded-b-xl">
          <div className="flex gap-3">
            {mode === "edit" && (
              <button
                onClick={() => {
                  closeModals();
                  openEditModal?.(vehicle);
                }}
                className="btn btn-primary"
              >
                Edit Vehicle
              </button>
            )}

            {mode === "booking" && (
              <button
                onClick={() => {
                  closeModals();
                  openBookingModal?.(vehicle);
                }}
                className="btn btn-primary flex items-center gap-2"
              >
                <FontAwesomeIcon icon={faCalendarCheck} className="w-4 h-4" />
                Book Vehicle
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
