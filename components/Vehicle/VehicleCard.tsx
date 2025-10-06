import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendar,
  faUsers,
  faGasPump,
  faEdit,
  faEye,
  faCalendarCheck,
  faStopCircle,
  faScrewdriverWrench,
} from "@fortawesome/free-solid-svg-icons";

import { Vehicle } from "@/lib/vehicleData";

type VehicleCardProps = {
  vehicle: any;
  openEditModal?: (vehicle: any) => void;
  openViewModal?: (vehicle: any) => void;
  openBookingDetailModal?: (vehicle: any) => void;
  openViewMaintenanceModal?: (vehicle: any) => void; // ✅ Added
  openBookingModal?: (vehicle: any) => void;
  openEndBookingModal?: (vehicle: any) => void;
  openMaintenanceModal?: (vehicle: any) => void;
  openBookedModal?: (vehicle: any) => void;
  getStatusColor?: (status: string) => string;
  getStatusText?: (status: string) => string;
  mode?: "edit" | "booking" | "default";
};

export default function VehicleCard({
  vehicle,
  openEditModal,
  openViewModal,
  openBookingDetailModal,
  openViewMaintenanceModal, 
  openBookingModal,
  openEndBookingModal,
  openMaintenanceModal,
  openBookedModal,
  getStatusColor,
  getStatusText,
  mode = "default",
}: VehicleCardProps) {
  const handleViewClick = () => {
    switch (vehicle.status) {
      case "maintenance":
        openViewMaintenanceModal?.(vehicle); 
        break;
      case "booked":
          openBookingDetailModal?.(vehicle);
        break;
      default:
        openViewModal?.(vehicle);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden">
      {/* Vehicle Image */}
      <div className="relative h-40 sm:h-48 bg-gray-200 overflow-hidden">
        {vehicle.image ? (
          <Image
            src={vehicle.image}
            alt={`${vehicle.make} ${vehicle.model}`}
            fill
            className="object-cover"
          />
        ) : (
          <img
            src="/car.jpg"
            alt="Fallback Car"
            className="w-full h-full object-cover"
          />
        )}

        {getStatusColor && getStatusText && (
          <div
            className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
              vehicle.status
            )}`}
          >
            {getStatusText(vehicle.status)}
          </div>
        )}
      </div>

      {/* Vehicle Details */}
      <div className="p-3 sm:p-4">
        <div className="flex justify-between items-start mb-2 sm:mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 truncate">
              {vehicle.make} {vehicle.model}
            </h3>
            <p className="text-gray-600 flex items-center gap-1 text-sm">
              <FontAwesomeIcon icon={faCalendar} className="w-3 h-3" />
              {vehicle.year} • {vehicle.type}
            </p>
          </div>
          <div className="text-right ml-2">
            <p className="text-xl sm:text-2xl font-bold text-primary">
              Rs {(vehicle.dailyRate ?? 0).toLocaleString()}
            </p>
            <p className="text-xs sm:text-sm text-gray-500">per day</p>
          </div>
        </div>

        {/* Vehicle Specs */}
        <div className="grid grid-cols-3 gap-2 sm:gap-4 py-2 sm:py-3 border-y border-gray-100">
          <div className="text-center">
            <FontAwesomeIcon
              icon={faUsers}
              className="text-gray-400 mb-1 w-3 h-3 sm:w-4 sm:h-4"
            />
            <p className="text-xs sm:text-sm font-medium">
              {vehicle.seats} seats
            </p>
          </div>
          <div className="text-center">
            <FontAwesomeIcon
              icon={faGasPump}
              className="text-gray-400 mb-1 w-3 h-3 sm:w-4 sm:h-4"
            />
            <p className="text-xs sm:text-sm font-medium">{vehicle.fuelType}</p>
          </div>
          <div className="text-center">
            <p className="text-xs sm:text-sm font-medium text-gray-600">
              {vehicle.addedDate}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-3 sm:mt-4">
          {mode === "edit" &&
                      vehicle.status !== "maintenance" &&
            vehicle.status !== "booked" && (
              <button
                onClick={() => openEditModal?.(vehicle)}
                className="flex-1 flex items-center justify-center gap-1 btn btn-primary"
              >
                <FontAwesomeIcon icon={faEdit} className="w-3 h-3" />
                <span>Edit</span>
              </button>
            )}

          {mode === "edit" && vehicle.status === "maintenance" && (
            <button
              onClick={() => openMaintenanceModal?.(vehicle)}
              className="flex-1 flex items-center justify-center gap-1 btn btn-primary"
            >
              <FontAwesomeIcon icon={faScrewdriverWrench} className="w-3 h-3" />
              <span>Maintenance</span>
            </button>
          )}

          {mode === "booking" && vehicle.status === "available" && (
            <button
              onClick={() => openBookingModal?.(vehicle)}
              className="flex-1 flex items-center justify-center gap-1 btn btn-primary"
            >
              <FontAwesomeIcon icon={faCalendarCheck} className="w-3 h-3" />
              <span>Book</span>
            </button>
          )}

          {mode === "booking" && vehicle.status === "booked" && (
            <button
              onClick={() => openEndBookingModal?.(vehicle)}
              className="flex-1 flex items-center justify-center gap-1 btn btn-danger"
            >
              <FontAwesomeIcon icon={faStopCircle} className="w-3 h-3" />
              <span>End Booking</span>
            </button>
          )}

          {/* View / Details */}
          <button
            onClick={handleViewClick}
            className="flex-1 flex items-center justify-center gap-1 btn btn-secondary"
          >
            <FontAwesomeIcon icon={faEye} className="w-3 h-3" />
            <span>View</span>
          </button>
        </div>
      </div>
    </div>
  );
}
