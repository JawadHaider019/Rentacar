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
  faHistory,
  faGaugeHigh,
} from "@fortawesome/free-solid-svg-icons";

type VehicleCardProps = {
  vehicle: any;
  openEditModal?: (vehicle: any) => void;
  openViewModal?: (vehicle: any) => void;
  openBookingDetailModal?: (vehicle: any) => void;
  openViewMaintenanceModal?: (vehicle: any) => void;
  openBookingModal?: (vehicle: any) => void;
  openEndBookingModal?: (vehicle: any) => void;
  openMaintenanceModal?: (vehicle: any) => void;
  openBookedModal?: (vehicle: any) => void;
  getStatusColor?: (status: string) => string;
  getStatusText?: (status: string) => string;
  mode?: "edit" | "booking" | "default";
  onViewBookingHistory?: (vehicleId: string) => void;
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
  getStatusColor,
  getStatusText,
  mode = "default",
  onViewBookingHistory,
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
    <div className="group card-interactive overflow-hidden flex flex-col">
      {/* Vehicle Image */}
      <div className="relative h-44 sm:h-48 bg-slate-200 overflow-hidden">
        <Image
          src={vehicle.image || "/car.jpg"}
          alt={`${vehicle.make} ${vehicle.model}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />

        {getStatusColor && getStatusText && (
          <div
            className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md shadow-sm ring-1 ring-black/5 ${getStatusColor(
              vehicle.status
            )}`}
          >
            {getStatusText(vehicle.status)}
          </div>
        )}

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white/95 text-xs">
          <span className="px-2.5 py-1 rounded-lg bg-black/45 backdrop-blur-md font-medium tracking-wide">
            {vehicle.licensePlate || "UNREGISTERED"}
          </span>
          {vehicle.transmission && (
            <span className="px-2 py-0.5 rounded-md bg-white/15 backdrop-blur-md capitalize text-[11px]">
              {vehicle.transmission}
            </span>
          )}
        </div>
      </div>

      {/* Vehicle Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start gap-2 mb-3.5">
            <div className="min-w-0">
              <h3 className="text-lg font-bold text-slate-900 truncate tracking-tight">
                {vehicle.make} {vehicle.model}
              </h3>
              <p className="text-slate-500 flex items-center gap-1.5 text-xs font-medium mt-0.5">
                <FontAwesomeIcon icon={faCalendar} className="w-3 h-3 text-emerald-700/70" />
                {vehicle.year} • {vehicle.type}
              </p>
            </div>
            <div className="text-right shrink-0">
              <p className="text-lg sm:text-xl font-extrabold text-[#022c22] tabular-nums">
                Rs {(vehicle.dailyRate ?? 0).toLocaleString()}
              </p>
              <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                per day
              </p>
            </div>
          </div>

          {/* Vehicle Specs */}
          <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-slate-50/90 border border-slate-100">
            <div className="text-center">
              <FontAwesomeIcon
                icon={faUsers}
                className="text-emerald-800/60 mb-1 w-3.5 h-3.5"
              />
              <p className="text-xs font-semibold text-slate-700">
                {vehicle.seats} Seats
              </p>
            </div>
            <div className="text-center border-x border-slate-200/70">
              <FontAwesomeIcon
                icon={faGasPump}
                className="text-emerald-800/60 mb-1 w-3.5 h-3.5"
              />
              <p className="text-xs font-semibold text-slate-700 truncate px-1">
                {vehicle.fuelType}
              </p>
            </div>
            <div className="text-center">
              <FontAwesomeIcon
                icon={faGaugeHigh}
                className="text-emerald-800/60 mb-1 w-3.5 h-3.5"
              />
              <p className="text-xs font-semibold text-slate-700 tabular-nums">
                {vehicle.mileage ? `${(vehicle.mileage / 1000).toFixed(0)}k km` : vehicle.addedDate}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 mt-4 pt-3.5 border-t border-slate-100">
          <div className="flex gap-2">
            {mode === "edit" &&
              vehicle.status !== "maintenance" &&
              vehicle.status !== "booked" && (
                <button
                  onClick={() => openEditModal?.(vehicle)}
                  className="flex-1 btn btn-primary py-2 text-xs"
                >
                  <FontAwesomeIcon icon={faEdit} className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              )}

            {mode === "edit" && vehicle.status === "maintenance" && (
              <button
                onClick={() => openMaintenanceModal?.(vehicle)}
                className="flex-1 btn btn-primary py-2 text-xs"
              >
                <FontAwesomeIcon icon={faScrewdriverWrench} className="w-3 h-3" />
                <span>Maintenance</span>
              </button>
            )}

            {mode === "booking" && vehicle.status === "available" && (
              <button
                onClick={() => openBookingModal?.(vehicle)}
                className="flex-1 btn btn-primary py-2 text-xs"
              >
                <FontAwesomeIcon icon={faCalendarCheck} className="w-3 h-3" />
                <span>Book Now</span>
              </button>
            )}

            {mode === "booking" && vehicle.status === "booked" && (
              <button
                onClick={() => openEndBookingModal?.(vehicle)}
                className="flex-1 btn btn-danger py-2 text-xs"
              >
                <FontAwesomeIcon icon={faStopCircle} className="w-3 h-3" />
                <span>End Trip</span>
              </button>
            )}

            <button
              onClick={handleViewClick}
              className="flex-1 btn btn-secondary py-2 text-xs"
            >
              <FontAwesomeIcon icon={faEye} className="w-3 h-3" />
              <span>Details</span>
            </button>
          </div>

          {mode === "default" && onViewBookingHistory && (
            <button
              onClick={() => onViewBookingHistory(vehicle.id)}
              className="w-full btn btn-primary py-2 text-xs"
            >
              <FontAwesomeIcon icon={faHistory} className="w-3 h-3" />
              <span>Booking History</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
