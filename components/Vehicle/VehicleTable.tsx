import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEdit,
  faEye,
  faCalendarCheck,
  faStopCircle,
  faScrewdriverWrench,
  faHistory,
} from "@fortawesome/free-solid-svg-icons";

type VehicleTableProps = {
  vehicles: any[];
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

export default function VehicleTable({
  vehicles,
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
}: VehicleTableProps) {
  const handleViewClick = (vehicle: any) => {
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
    <div className="card overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50/90 border-b border-slate-200/80">
            <tr>
              <th className="px-5 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Vehicle
              </th>
              <th className="px-4 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-4 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Year
              </th>
              <th className="px-4 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Daily Rate
              </th>
              <th className="px-4 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3.5 text-left text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Added
              </th>
              <th className="px-5 py-3.5 text-right text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-100">
            {vehicles.map((vehicle) => (
              <tr
                key={vehicle.id}
                className="hover:bg-emerald-50/30 transition-colors"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex-shrink-0 h-12 w-16 bg-slate-200 rounded-xl overflow-hidden relative ring-1 ring-slate-200">
                      <Image
                        src={vehicle.image || "/car.jpg"}
                        alt={`${vehicle.make} ${vehicle.model}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {vehicle.make} {vehicle.model}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {vehicle.fuelType} • {vehicle.seats} seats •{" "}
                        <span className="font-medium text-slate-600">
                          {vehicle.licensePlate}
                        </span>
                      </div>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3.5 text-sm font-medium text-slate-700">
                  {vehicle.type}
                </td>

                <td className="px-4 py-3.5 text-sm text-slate-600 tabular-nums">
                  {vehicle.year}
                </td>

                <td className="px-4 py-3.5 text-sm font-bold text-[#022c22] tabular-nums">
                  Rs {(vehicle.dailyRate ?? 0).toLocaleString()}
                  <span className="text-xs font-normal text-slate-400">/day</span>
                </td>

                <td className="px-4 py-3.5">
                  {getStatusColor && getStatusText && (
                    <span
                      className={`px-2.5 py-1 inline-flex text-xs font-semibold rounded-full ${getStatusColor(
                        vehicle.status
                      )}`}
                    >
                      {getStatusText(vehicle.status)}
                    </span>
                  )}
                </td>

                <td className="px-4 py-3.5 text-xs text-slate-500 tabular-nums">
                  {vehicle.addedDate}
                </td>

                <td className="px-5 py-3.5">
                  <div className="flex items-center justify-end gap-2">
                    {mode === "edit" &&
                      vehicle.status !== "ended" &&
                      vehicle.status !== "booked" &&
                      vehicle.status !== "maintenance" && (
                        <button
                          onClick={() => openEditModal?.(vehicle)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-50 text-[#022c22] hover:bg-emerald-100 font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <FontAwesomeIcon icon={faEdit} className="w-3 h-3" />
                          Edit
                        </button>
                      )}

                    {mode === "edit" && vehicle.status === "maintenance" && (
                      <button
                        onClick={() => openMaintenanceModal?.(vehicle)}
                        className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 hover:bg-amber-100 font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <FontAwesomeIcon icon={faScrewdriverWrench} className="w-3 h-3" />
                        Maintenance
                      </button>
                    )}

                    {mode === "booking" && vehicle.status === "available" && (
                      <button
                        onClick={() => openBookingModal?.(vehicle)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-50 text-[#022c22] hover:bg-emerald-100 font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <FontAwesomeIcon icon={faCalendarCheck} className="w-3 h-3" />
                        Book
                      </button>
                    )}

                    {mode === "booking" && vehicle.status === "booked" && (
                      <button
                        onClick={() => openEndBookingModal?.(vehicle)}
                        className="px-3 py-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <FontAwesomeIcon icon={faStopCircle} className="w-3 h-3" />
                        End Trip
                      </button>
                    )}

                    <button
                      onClick={() => handleViewClick(vehicle)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <FontAwesomeIcon icon={faEye} className="w-3 h-3" />
                      View
                    </button>

                    {mode === "default" && onViewBookingHistory && (
                      <button
                        onClick={() => onViewBookingHistory(vehicle.id)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-900 text-white hover:bg-emerald-800 font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                      >
                        <FontAwesomeIcon icon={faHistory} className="w-3 h-3" />
                        History
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile List */}
      <div className="sm:hidden divide-y divide-slate-100">
        {vehicles.map((vehicle) => (
          <div key={vehicle.id} className="p-4 hover:bg-slate-50/70">
            <div className="flex justify-between items-start gap-2">
              <div>
                <span className="font-bold text-slate-900">
                  {vehicle.make} {vehicle.model}
                </span>
                <p className="text-xs text-slate-500 mt-0.5">
                  {vehicle.year} • {vehicle.type} • Rs{" "}
                  {(vehicle.dailyRate ?? 0).toLocaleString()}/day
                </p>
              </div>
              {getStatusColor && getStatusText && (
                <span
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-full ${getStatusColor(
                    vehicle.status
                  )}`}
                >
                  {getStatusText(vehicle.status)}
                </span>
              )}
            </div>

            <div className="mt-3 flex gap-2 flex-wrap">
              {mode === "edit" &&
                vehicle.status !== "ended" &&
                vehicle.status !== "booked" &&
                vehicle.status !== "maintenance" && (
                  <button
                    onClick={() => openEditModal?.(vehicle)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-50 text-[#022c22] text-xs font-semibold flex items-center gap-1.5"
                  >
                    <FontAwesomeIcon icon={faEdit} className="w-3 h-3" />
                    Edit
                  </button>
                )}

              {mode === "edit" && vehicle.status === "maintenance" && (
                <button
                  onClick={() => openMaintenanceModal?.(vehicle)}
                  className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 text-xs font-semibold flex items-center gap-1.5"
                >
                  <FontAwesomeIcon icon={faScrewdriverWrench} className="w-3 h-3" />
                  Maintenance
                </button>
              )}

              {mode === "booking" && vehicle.status === "available" && (
                <button
                  onClick={() => openBookingModal?.(vehicle)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-50 text-[#022c22] text-xs font-semibold flex items-center gap-1.5"
                >
                  <FontAwesomeIcon icon={faCalendarCheck} className="w-3 h-3" />
                  Book
                </button>
              )}

              {mode === "booking" && vehicle.status === "booked" && (
                <button
                  onClick={() => openEndBookingModal?.(vehicle)}
                  className="px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-semibold flex items-center gap-1.5"
                >
                  <FontAwesomeIcon icon={faStopCircle} className="w-3 h-3" />
                  End Trip
                </button>
              )}

              <button
                onClick={() => handleViewClick(vehicle)}
                className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5"
              >
                <FontAwesomeIcon icon={faEye} className="w-3 h-3" />
                View
              </button>

              {mode === "default" && onViewBookingHistory && (
                <button
                  onClick={() => onViewBookingHistory(vehicle.id)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-900 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <FontAwesomeIcon icon={faHistory} className="w-3 h-3" />
                  History
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
