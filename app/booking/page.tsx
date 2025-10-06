"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

import VehicleCard from "@/components/Vehicle/VehicleCard";
import VehicleTable from "@/components/Vehicle/VehicleTable";
import { vehiclesData as importedVehiclesData } from "@/lib/vehicleData";
import VehicleDetails from "@/components/Vehicle/VehicleDetails";
import { Vehicle } from "@/lib/vehicleConfig";
import VehicleBooking from "@/components/Vehicle/VehicleBooking";
import { BookingData, Booking } from "@/lib/BookingData"; // Import Booking array
import VehicleFilters, { FilterConfig } from "@/components/Filter/VehicleFilters";
import MobileSearchBar from "@/components/Filter/MobileSearchBar";
import VehicleEndBookingModel from "@/components/Vehicle/VehicleEndBooking";
import VehicleBookingDetails from "@/components/Vehicle/VehicleBookingDetails";

// Memoized vehicle data mapping
const mapVehicleData = (vehicles: any[]): Vehicle[] => {
  return vehicles.map(vehicle => ({
    ...vehicle,
    insuranceExpiry: vehicle.insuranceExpiry || "",
  })) as Vehicle[];
};

const CarBooking = () => {
  const [vehicles] = useState<Vehicle[]>(() => mapVehicleData(importedVehiclesData));
  const [showFilters, setShowFilters] = useState(false);

  const [selectedBooking, setSelectedBooking] = useState<BookingData | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);


const openBookingDetailModal = (vehicle: Vehicle) => {
  const vehicleBooking = Booking.find(b => b.vehicleId === vehicle.id);

  if (vehicleBooking) {
    setSelectedBooking(vehicleBooking);
  } else {
    console.warn("No booking found for vehicle:", vehicle.id);
    setSelectedBooking(null); 
  }
  setShowDetailModal(true);
};


  const closeDetailModal = () => {
    setSelectedBooking(null);
    setShowDetailModal(false);
  };

  const [filters, setFilters] = useState<FilterConfig>({
    searchTerm: "",
    typeFilter: "all",
    viewMode: "grid",
    bookingStatusFilter: "available",
    statusFilter: "all",
    sortOrder: "desc",
  });

  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  // Booking modal state
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [driverRate, setDriverRate] = useState<number>(0);

  const [currentStep, setCurrentStep] = useState(1);

  // Initialize form data with useMemo to prevent unnecessary re-renders
  const initialFormData = useMemo((): BookingData => ({
    fullName: "",
    email: "",
    phone: "",
    cnicNumber: "",
    currentMeterReading: 0,
    vehicleConditionPhotos: [],
    driverType: "self-drive",
    vehicleId: 0,
    destinationLocation: "",
    paymentMethod: "",
    notes: "",
    startDateTime: "",
    endDateTime: "",
    rentalType: "daily",
    vehicleDefects: [],
    cnicFront: null,
    cnicBack: null,
    vehicleConditionVideo: null,
    assignedDriver: "",
    driverId: "",
    vehicleScratches: "",
    hasGuarantor: false,
    guarantorName: "",
    guarantorCNIC: "",
    guarantorDetails: "",
    guarantorPhone: "",
    guarantorCNICFront: null,
    guarantorCNICBack: null,
    meterReadingImage: null,
    discount: 0,
    additionalCharges: 0,
    totalPrice: 0,
  }), []);

  const [formData, setFormData] = useState<BookingData>(initialFormData);

  // Optimized updateField with useCallback
  const updateField = useCallback(<K extends keyof BookingData>(field: K, value: BookingData[K]) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const [showEndBookingModal, setShowEndBookingModal] = useState(false);
  const [activeVehicle, setActiveVehicle] = useState<Vehicle | null>(null);
  

  const openEndBookingModal = (vehicle: Vehicle) => {
    setActiveVehicle({
      ...vehicle,
      dailyRate: vehicle.dailyRate || 0,
      driverRate: vehicle.driverRate || 0,
      startDateTime: vehicle.startDateTime || new Date().toISOString(),
      selfDrive: vehicle.selfDrive ?? true,
    });
    setShowEndBookingModal(true);
  };

  
  const handleEndBooking = (endData: any) => {
    console.log("Booking Ended for vehicle:", { ...activeVehicle, ...endData });
    setShowEndBookingModal(false);
    setActiveVehicle(null);
  };


  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    console.log("Booking Submitted:", formData);
    setShowBookingModal(false);
    setCurrentStep(1);
    setFormData(initialFormData);
  }, [formData, initialFormData]);

  const handleCancelBooking = useCallback(() => {
    setShowBookingModal(false);
    setCurrentStep(1);
    setFormData(initialFormData);
  }, [initialFormData]);

  const openBookingModal = useCallback((vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setShowBookingModal(true);
  }, []);

  const openViewModal = useCallback((vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setShowViewModal(true);
  }, []);

  const closeViewModal = useCallback(() => {
    setShowViewModal(false);
    setSelectedVehicle(null);
  }, []);

  const getStatusColor = useCallback((status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  }, []);


  const getStatusText = useCallback((status: string) => {
    switch (status) {
      case "available":
        return "Available for Booking";
      case "booked":
        return "Currently Booked";
      default:
        return status;
    }
  }, []);

  useEffect(() => {
    if (showViewModal || showBookingModal || showDetailModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [showViewModal, showBookingModal, showDetailModal]);

  const clearFilters = useCallback(() => {
    setFilters({
      searchTerm: "",
      typeFilter: "all",
      viewMode: filters.viewMode,
      bookingStatusFilter: "available",
      statusFilter: "all",
      sortOrder: "desc",
    });
    setShowFilters(false);
  }, [filters.viewMode]);


  const filteredVehicles = useMemo(() => {
    return vehicles
      .filter((vehicle) => {
        const matchesType =
          filters.typeFilter === "all" || vehicle.type === filters.typeFilter;

        const matchesSearch =
          filters.searchTerm === "" ||
          (vehicle.make?.toLowerCase() || "").includes(
            filters.searchTerm.toLowerCase()
          ) ||
          (vehicle.model?.toLowerCase() || "").includes(
            filters.searchTerm.toLowerCase()
          );

        const matchesStatus =
          vehicle.status === filters.bookingStatusFilter;

        return matchesType && matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        const dateA = new Date(a.addedDate || "").getTime();
        const dateB = new Date(b.addedDate || "").getTime();
        return filters.sortOrder === "asc" ? dateA - dateB : dateB - dateA;
      });
  }, [vehicles, filters]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Book a Car
            </h1>
            <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">
              Choose from our available vehicles
            </p>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <MobileSearchBar
          searchTerm={filters.searchTerm}
          onSearchChange={(value) => setFilters(prev => ({ ...prev, searchTerm: value }))}
          onToggleFilters={() => setShowFilters(!showFilters)}
        />

        {/* Filters Section */}
        <VehicleFilters
          filters={filters}
          onFiltersChange={setFilters}
          onClearFilters={clearFilters}
          showFilters={showFilters}
          onShowFiltersChange={setShowFilters}
          mode="booking"
          resultsCount={filteredVehicles.length}
          totalCount={vehicles.length} 
        />

        {filters.viewMode === "grid" ? (
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredVehicles.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <div className="text-4xl text-gray-300">🚗</div>
                <p className="text-gray-500">
                  No cars available for booking right now.
                </p>
                <button
                  onClick={clearFilters}
                  className="text-blue-600 underline mt-2"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              filteredVehicles.map(vehicle => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  openEditModal={() => { }}
                  openViewModal={openViewModal}
                  openBookingDetailModal={() => openBookingDetailModal(vehicle)}
                  getStatusColor={getStatusColor}
                  getStatusText={getStatusText}
                  mode="booking"
                  openBookingModal={openBookingModal}
                  openEndBookingModal={openEndBookingModal}
                />
              ))
            )}
          </div>
        ) : (
  <VehicleTable
    vehicles={filteredVehicles}
    openEditModal={() => { }}
    openViewModal={openViewModal}
    openBookingDetailModal={openBookingDetailModal}          
    getStatusColor={getStatusColor}
    getStatusText={getStatusText}
    mode="booking"
    openBookingModal={openBookingModal}
    openEndBookingModal={openEndBookingModal}   
  />
)}

        {/* View Modal */}
        <VehicleDetails
          show={showViewModal}
          vehicle={selectedVehicle}
          closeModals={closeViewModal}
          openEditModal={() => { }}
          getStatusColor={getStatusColor}
          getStatusText={getStatusText}
          mode="booking"
          openBookingModal={openBookingModal}
        />

        {/* Booking Modal */}
        {showBookingModal && selectedVehicle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="bg-white rounded-xl shadow-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <VehicleBooking
                vehicleName={`${selectedVehicle.make} ${selectedVehicle.model}`}
                formData={formData}
                updateField={updateField}
                currentStep={currentStep}
                setCurrentStep={setCurrentStep}
                mode="create"
                onCancel={handleCancelBooking}
                onSubmit={handleSubmit}
                dailyRate={selectedVehicle.dailyRate || 0}
                weeklyRate={selectedVehicle.weeklyRate || 0}
                monthlyRate={selectedVehicle.monthlyRate || 0}
              />
            </div>
          </div>
        )}

        {/* Booking Details Modal - FIXED: Only show when we have booking data */}
        {showDetailModal && selectedBooking && (
          <VehicleBookingDetails
            booking={selectedBooking}
            onClose={closeDetailModal}
          />
        )}

        {/* End Booking Modal */}
        {showEndBookingModal && activeVehicle && (
          <VehicleEndBookingModel
            vehicle={activeVehicle}
            onCancel={() => setShowEndBookingModal(false)}
            onEnd={handleEndBooking}
          />
        )}

      </div>
    </div>
  );
};

export default CarBooking;