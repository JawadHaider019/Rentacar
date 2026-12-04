"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { vehiclesData as initialVehiclesData } from "@/lib/vehicleData";
import { Vehicle } from "@/lib/vehicleConfig";
import { Booking as initialBookings, BookingData } from "@/lib/BookingData";
import { driversData as initialDrivers, Driver } from "@/lib/DriversData";
import {
  maintenanceRecords as initialMaintenance,
  MaintenanceRecord,
} from "@/lib/MaintenanceData";

export interface OrganizationProfile {
  name: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  logo: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: "success" | "error" | "info";
}

interface RentalContextType {
  vehicles: Vehicle[];
  bookings: BookingData[];
  drivers: Driver[];
  maintenance: MaintenanceRecord[];
  organization: OrganizationProfile;
  addVehicle: (vehicle: Vehicle) => void;
  updateVehicle: (vehicle: Vehicle) => void;
  createBooking: (vehicleId: number, booking: BookingData) => void;
  endBooking: (vehicleId: number, endData?: Record<string, unknown>) => void;
  updateOrganization: (profile: Partial<OrganizationProfile>) => void;
  showToast: (title: string, type?: ToastMessage["type"], description?: string) => void;
  resetDemoData: () => void;
}

const DEFAULT_ORG: OrganizationProfile = {
  name: "Emerald Fleet",
  tagline: "Rent A Car Management",
  email: "fleet@emeraldfleet.pk",
  phone: "+92 300 1234567",
  address: "Main Shahrah-e-Faisal, Karachi",
  logo: "/logo.jpg",
};

const STORAGE_KEY = "rentacar_app_state_v1";

const mapInitialVehicles = (): Vehicle[] =>
  initialVehiclesData.map((v) => ({
    ...v,
    insuranceExpiry: v.insuranceExpiry || "",
    maintenanceRecords: (v as unknown as Vehicle).maintenanceRecords || [],
  })) as unknown as Vehicle[];

const RentalContext = createContext<RentalContextType | undefined>(undefined);

export function RentalProvider({ children }: { children: React.ReactNode }) {
  const [vehicles, setVehicles] = useState<Vehicle[]>(mapInitialVehicles);
  const [bookings, setBookings] = useState<BookingData[]>(initialBookings);
  const [drivers] = useState<Driver[]>(initialDrivers);
  const [maintenance] = useState<MaintenanceRecord[]>(initialMaintenance);
  const [organization, setOrganization] = useState<OrganizationProfile>(DEFAULT_ORG);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.vehicles) && parsed.vehicles.length > 0) {
          setVehicles(parsed.vehicles);
        }
        if (Array.isArray(parsed.bookings)) {
          setBookings(parsed.bookings);
        }
        if (parsed.organization) {
          setOrganization({ ...DEFAULT_ORG, ...parsed.organization });
        }
      }
    } catch {
      // Ignore storage errors and fall back to defaults
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ vehicles, bookings, organization })
      );
    } catch {
      // Ignore quota errors
    }
  }, [vehicles, bookings, organization, hydrated]);

  const showToast = useCallback(
    (title: string, type: ToastMessage["type"] = "success", description?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, title, type, description }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const addVehicle = useCallback(
    (vehicle: Vehicle) => {
      const newVehicle: Vehicle = {
        ...vehicle,
        id: vehicle.id || Date.now(),
        addedDate: vehicle.addedDate || new Date().toISOString().split("T")[0],
        image: vehicle.image || "/car.jpg",
        maintenanceRecords: vehicle.maintenanceRecords || [],
      };
      setVehicles((prev) => [newVehicle, ...prev]);
      showToast(
        `${newVehicle.make} ${newVehicle.model} added`,
        "success",
        "Vehicle is now listed in your fleet inventory."
      );
    },
    [showToast]
  );

  const updateVehicle = useCallback(
    (updated: Vehicle) => {
      setVehicles((prev) => prev.map((v) => (v.id === updated.id ? updated : v)));
      showToast(`${updated.make} ${updated.model} updated`, "success");
    },
    [showToast]
  );

  const createBooking = useCallback(
    (vehicleId: number, booking: BookingData) => {
      const newBooking: BookingData = {
        ...booking,
        id: Date.now(),
        vehicleId,
      };
      setBookings((prev) => [newBooking, ...prev]);
      setVehicles((prev) =>
        prev.map((v) =>
          v.id === vehicleId ? { ...v, status: "booked" } : v
        )
      );
      showToast(
        "Booking confirmed",
        "success",
        `Reserved for ${booking.fullName || "customer"}.`
      );
    },
    [showToast]
  );

  const endBooking = useCallback(
    (vehicleId: number) => {
      setVehicles((prev) =>
        prev.map((v) =>
          v.id === vehicleId ? { ...v, status: "available" } : v
        )
      );
      showToast(
        "Booking completed",
        "info",
        "Vehicle has been marked available for new bookings."
      );
    },
    [showToast]
  );

  const updateOrganization = useCallback(
    (profile: Partial<OrganizationProfile>) => {
      setOrganization((prev) => ({ ...prev, ...profile }));
      showToast("Organization profile saved", "success");
    },
    [showToast]
  );

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setVehicles(mapInitialVehicles());
    setBookings(initialBookings);
    setOrganization(DEFAULT_ORG);
    showToast("Demo data restored", "info");
  }, [showToast]);

  return (
    <RentalContext.Provider
      value={{
        vehicles,
        bookings,
        drivers,
        maintenance,
        organization,
        addVehicle,
        updateVehicle,
        createBooking,
        endBooking,
        updateOrganization,
        showToast,
        resetDemoData,
      }}
    >
      {children}

      {/* Global Toast Container */}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((toast) => {
          const borderColor =
            toast.type === "error"
              ? "border-red-500"
              : toast.type === "info"
              ? "border-teal-600"
              : "border-emerald-600";
          const dotColor =
            toast.type === "error"
              ? "bg-red-500"
              : toast.type === "info"
              ? "bg-teal-600"
              : "bg-emerald-600";

          return (
            <div
              key={toast.id}
              className={`pointer-events-auto bg-white border-l-4 ${borderColor} rounded-xl shadow-lg p-3.5 ring-1 ring-black/5 flex items-start gap-3 transition-all animate-[fadeIn_0.2s_ease-out]`}
            >
              <span className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 ${dotColor}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900">{toast.title}</p>
                {toast.description && (
                  <p className="text-xs text-gray-600 mt-0.5">{toast.description}</p>
                )}
              </div>
              <button
                onClick={() =>
                  setToasts((prev) => prev.filter((t) => t.id !== toast.id))
                }
                className="text-gray-400 hover:text-gray-600 text-xs font-medium px-1"
                aria-label="Dismiss notification"
              >
                ✕
              </button>
            </div>
          );
        })}
      </div>
    </RentalContext.Provider>
  );
}

export function useRental() {
  const ctx = useContext(RentalContext);
  if (!ctx) {
    throw new Error("useRental must be used within a RentalProvider");
  }
  return ctx;
}
