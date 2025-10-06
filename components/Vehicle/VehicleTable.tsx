// components/VehicleTable.tsx
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEdit,
  faEye,
  faCalendarCheck,
  faStopCircle,
  faScrewdriverWrench,
} from "@fortawesome/free-solid-svg-icons";

type VehicleTableProps = {
  vehicles: any[]; // ✅ plural, array of vehicles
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
  openBookedModal,
  getStatusColor,
  getStatusText,
  mode = "default",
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
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Vehicle
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Type
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Year
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Daily Rate
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Added Date
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {vehicles.map((vehicle) => (
              <tr key={vehicle.id} className="hover:bg-gray-50">
                {/* Vehicle Info */}
                <td className="px-4 py-4 flex items-center gap-3">
                  <div className="flex-shrink-0 h-12 w-16 bg-gray-200 rounded-lg overflow-hidden relative">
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
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {vehicle.make} {vehicle.model}
                    </div>
                    <div className="text-sm text-gray-500">
                      {vehicle.fuelType} • {vehicle.seats} seats
                    </div>
                  </div>
                </td>

                {/* Type */}
                <td className="px-4 py-4 text-sm">{vehicle.type}</td>

                {/* Year */}
                <td className="px-4 py-4 text-sm">{vehicle.year}</td>

                {/* Rate */}
                <td className="px-4 py-4 text-sm font-medium">
                  Rs {(vehicle.dailyRate ?? 0).toLocaleString()}/day
                </td>

                {/* Status */}
                <td className="px-4 py-4">
                  {getStatusColor && getStatusText && (
                    <span
                      className={`px-2 inline-flex text-xs font-semibold rounded-full ${getStatusColor(
                        vehicle.status
                      )}`}
                    >
                      {getStatusText(vehicle.status)}
                    </span>
                  )}
                </td>

                {/* Added Date */}
                <td className="px-4 py-4 text-sm text-gray-500">
                  {vehicle.addedDate}
                </td>

                {/* Actions */}
                <td className="px-4 py-4 flex gap-3">
                  {mode === "edit" &&
                    vehicle.status !== "ended" &&
                    vehicle.status !== "booked" &&
                    vehicle.status !== "maintenance" && (
                      <button
                        onClick={() => openEditModal?.(vehicle)}
                        className="text-primary flex items-center gap-1"
                      >
                        <FontAwesomeIcon icon={faEdit} className="w-4 h-4" />
                        Edit
                      </button>
                    )}

                  {mode === "edit" && vehicle.status === "maintenance" && (
                    <button
                      onClick={() => openMaintenanceModal?.(vehicle)}
                      className="text-primary flex items-center gap-1"
                    >
                      <FontAwesomeIcon
                        icon={faScrewdriverWrench}
                        className="w-4 h-4"
                      />
                      Maintenance
                    </button>
                  )}

                  {mode === "booking" && vehicle.status === "available" && (
                    <button
                      onClick={() => openBookingModal?.(vehicle)}
                      className="text-primary flex items-center gap-1"
                    >
                      <FontAwesomeIcon
                        icon={faCalendarCheck}
                        className="w-4 h-4"
                      />
                      Book
                    </button>
                  )}


                  <button
                    onClick={() => handleViewClick(vehicle)}
                    className="text-gray-500 flex items-center gap-1"
                  >
                    <FontAwesomeIcon icon={faEye} className="w-4 h-4" />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile List */}
      <div className="sm:hidden divide-y divide-gray-200">
        {vehicles.map((vehicle) => (
          <div key={vehicle.id} className="p-4 hover:bg-gray-50">
            <div className="flex justify-between items-center">
              <span className="font-medium">
                {vehicle.make} {vehicle.model}
              </span>
              {getStatusColor && getStatusText && (
                <span
                  className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                    vehicle.status
                  )}`}
                >
                  {getStatusText(vehicle.status)}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-500">
              {vehicle.year} • {vehicle.type}
            </p>

            {/* Mobile Actions */}
            <div className="mt-3 flex gap-3 flex-wrap">
              {mode === "edit" &&
                vehicle.status !== "ended" &&
                vehicle.status !== "booked" &&
                vehicle.status !== "maintenance" && (
                  <button
                    onClick={() => openEditModal?.(vehicle)}
                    className="text-primary text-sm"
                  >
                    Edit
                  </button>
                )}

              {mode === "edit" && vehicle.status === "maintenance" && (
                <button
                  onClick={() => openMaintenanceModal?.(vehicle)}
                  className="text-blue-500 text-sm"
                >
                  Maintenance
                </button>
              )}

              {mode === "booking" && vehicle.status === "available" && (
                <button
                  onClick={() => openBookingModal?.(vehicle)}
                  className="text-green-600 text-sm"
                >
                  Book
                </button>
              )}

              {mode === "booking" && vehicle.status === "booked" && (
                <button
                  onClick={() => openEndBookingModal?.(vehicle)}
                  className="text-red-500 text-sm"
                >
                  End Booking
                </button>
              )}

              <button
                onClick={() => handleViewClick(vehicle)}
                className="flex-1 flex items-center justify-center gap-1 btn btn-secondary"
              >
                <FontAwesomeIcon icon={faEye} className="w-3 h-3" />
                <span>View</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
