"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faTimes } from "@fortawesome/free-solid-svg-icons";

import VehicleCard from "@/components/Vehicle/VehicleCard";
import VehicleTable from "@/components/Vehicle/VehicleTable";
import VehicleForm from "@/components/Vehicle/AddVehicleForm";
import { vehiclesData as importedVehiclesData } from "@/lib/vehicleData";
import VehicleDetails from "@/components/Vehicle/VehicleDetails";
import { Vehicle } from "@/lib/vehicleConfig";
import VehicleFilters, { FilterConfig } from "@/components/Filter/VehicleFilters";
import MobileSearchBar from "@/components/Filter/MobileSearchBar";
import VehicleBookingDetails from "@/components/Vehicle/VehicleBookingDetails";
import { BookingData, Booking } from "@/lib/BookingData";
import AddMaintenance from "@/components/Vehicle/AddMaintenanceModel";
import MaintenanceViewModal from "@/components/Vehicle/ViewMaintenanceModal";
import { MaintenanceRecord } from "@/lib/MaintenanceData";


const mapVehicleData = (vehicles: any[]): Vehicle[] =>
  vehicles.map(vehicle => ({
    ...vehicle,
    insuranceExpiry: vehicle.insuranceExpiry || "",
    maintenanceRecords: vehicle.maintenanceRecords || [],
  })) as Vehicle[];

const Inventory = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>(() => mapVehicleData(importedVehiclesData));
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterConfig>({
    searchTerm: "",
    typeFilter: "all",
    statusFilter: "all",
    sortOrder: "desc",
    viewMode: "grid",
  });

  // Modal states
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<BookingData | null>(null);
  const [editFormData, setEditFormData] = useState<Vehicle | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [makeSearch, setMakeSearch] = useState("");
  const [modelSearch, setModelSearch] = useState("");

  // Maintenance modals
  const [isMaintenanceOpen, setIsMaintenanceOpen] = useState(false);
  const [isViewMaintenanceOpen, setIsViewMaintenanceOpen] = useState(false);

  // Open maintenance modal for adding new maintenance
  const openMaintenanceModal = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsMaintenanceOpen(true);
  };

  // Open maintenance view modal for viewing/updating existing maintenance
  const openViewMaintenanceModal = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsViewMaintenanceOpen(true);
  };

  const handleSaveMaintenance = (updatedRecords: Vehicle["maintenanceRecords"]) => {
    if (!selectedVehicle) return;
    setVehicles(prev =>
      prev.map(v => v.id === selectedVehicle.id ? { ...v, maintenanceRecords: updatedRecords } : v)
    );
    // Close modal and reset state
    setIsMaintenanceOpen(false);
    setSelectedVehicle(null);
  };

  // Handle completing maintenance from view modal
  const handleCompleteMaintenance = (updatedRecord: MaintenanceRecord) => {
    if (!selectedVehicle) return;

    setVehicles(prev =>
      prev.map(v =>
        v.id === selectedVehicle.id
          ? {
            ...v,
            maintenanceRecords: v.maintenanceRecords.map(
              (record: MaintenanceRecord) =>
                record.id === updatedRecord.id ? updatedRecord : record
            ),
          }
          : v
      )
    );
    setIsViewMaintenanceOpen(false);
    setSelectedVehicle(null);
  };


  // Add proper close handlers
  const handleCloseMaintenance = () => {
    setIsMaintenanceOpen(false);
    setSelectedVehicle(null);
  };

  const handleCloseViewMaintenance = () => {
    setIsViewMaintenanceOpen(false);
    setSelectedVehicle(null);
  };

  // Filtered vehicles
  const filteredVehicles = vehicles
    .filter(vehicle => {
      const matchesStatus = filters.statusFilter === "all" || vehicle.status === filters.statusFilter;
      const matchesType = filters.typeFilter === "all" || vehicle.type === filters.typeFilter;
      const matchesSearch =
        filters.searchTerm === "" ||
        vehicle.make.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        vehicle.model.toLowerCase().includes(filters.searchTerm.toLowerCase());
      return matchesStatus && matchesType && matchesSearch;
    })
    .sort((a, b) => {
      const dateA = new Date(a.addedDate || "").getTime();
      const dateB = new Date(b.addedDate || "").getTime();
      return filters.sortOrder === "asc" ? dateA - dateB : dateB - dateA;
    });

  // Modal handlers
  const openEditModal = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setEditFormData({ ...vehicle });
    setCurrentStep(1);
    setMakeSearch(vehicle.make);
    setModelSearch(vehicle.model);
    setShowEditModal(true);
  };

  const openViewModal = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setShowViewModal(true);
  };

  const openBookingDetailModal = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    const vehicleBooking = Booking.find(b => b.vehicleId === vehicle.id);
    setSelectedBooking(vehicleBooking || Booking[0] || null);
    setShowDetailModal(true);
  };

  const closeModals = () => {
    setShowEditModal(false);
    setShowViewModal(false);
    setShowDetailModal(false);
    setSelectedVehicle(null);
    setSelectedBooking(null);
    setEditFormData(null);
    setCurrentStep(1);
    setMakeSearch("");
    setModelSearch("");
  };

  const closeDetailModal = () => {
    setShowDetailModal(false);
    setSelectedBooking(null);
  };

  // Edit form
  const updateEditField = <K extends keyof Vehicle>(field: K, value: Vehicle[K]) => {
    if (editFormData) setEditFormData(prev => ({ ...prev!, [field]: value }));
  };

  const saveChanges = () => {
    if (editFormData && selectedVehicle) {
      setVehicles(prev => prev.map(v => v.id === selectedVehicle.id ? editFormData : v));
      closeModals();
    }
  };

  // Helpers
  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "bg-green-100 text-green-800";
      case "booked": return "bg-blue-100 text-blue-800";
      case "ended": return "bg-gray-100 text-gray-800";
      case "maintenance": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "available": return "Available";
      case "booked": return "Booked";
      case "ended": return "Booking Ended";
      case "maintenance": return "Maintenance";
      default: return status;
    }
  };

  useEffect(() => {
    document.body.style.overflow = (showEditModal || showViewModal || showDetailModal || isMaintenanceOpen || isViewMaintenanceOpen) ? "hidden" : "";
  }, [showEditModal, showViewModal, showDetailModal, isMaintenanceOpen, isViewMaintenanceOpen]);

  const clearFilters = () => {
    setFilters(prev => ({ ...prev, searchTerm: "", typeFilter: "all", statusFilter: "all" }));
    setShowFilters(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Vehicle Inventory</h1>
            <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">Manage your rental fleet</p>
          </div>
          <Link href="/addinventory" className="btn btn-primary">
            <FontAwesomeIcon icon={faPlus} className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-sm sm:text-base">Add New Vehicle</span>
          </Link>
        </div>

        {/* Mobile Search */}
        <MobileSearchBar
          searchTerm={filters.searchTerm}
          onSearchChange={val => setFilters(prev => ({ ...prev, searchTerm: val }))}
          onToggleFilters={() => setShowFilters(!showFilters)}
        />

        {/* Filters */}
        <VehicleFilters
          filters={filters}
          onFiltersChange={setFilters}
          onClearFilters={clearFilters}
          showFilters={showFilters}
          onShowFiltersChange={setShowFilters}
          mode="inventory"
          resultsCount={filteredVehicles.length}
          totalCount={vehicles.length}
        />

        {/* Vehicles Grid / Table */}
        {filters.viewMode === "grid" ? (
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredVehicles.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <div className="text-4xl text-gray-300">🚗</div>
                <p className="text-gray-500">No vehicles found matching your filters.</p>
                <button onClick={clearFilters} className="text-blue-600 underline mt-2">Clear filters</button>
              </div>
            ) : filteredVehicles.map(vehicle => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                openEditModal={openEditModal}
                openViewModal={openViewModal}
                openBookingDetailModal={openBookingDetailModal}
                getStatusColor={getStatusColor}
                getStatusText={getStatusText}
                mode="edit"
                openMaintenanceModal={openMaintenanceModal}
                openViewMaintenanceModal={openViewMaintenanceModal}
              />
            ))}
          </div>
        ) : (
          <VehicleTable
            vehicles={filteredVehicles}
            openEditModal={openEditModal}
            openViewModal={openViewModal}
            openBookingDetailModal={openBookingDetailModal}
            getStatusColor={getStatusColor}
            getStatusText={getStatusText}
            mode="edit"
            openMaintenanceModal={openMaintenanceModal}
            openViewMaintenanceModal={openViewMaintenanceModal}
          />
        )}

        {/* Add Maintenance Modal */}
        {selectedVehicle && (
          <AddMaintenance
            vehicle={selectedVehicle}
            isOpen={isMaintenanceOpen}
            onClose={handleCloseMaintenance}
            onSave={handleSaveMaintenance}
          />
        )}

        {/* View Maintenance Modal */}
        {selectedVehicle && (
          <MaintenanceViewModal
            isOpen={isViewMaintenanceOpen}
            onClose={handleCloseViewMaintenance}
            maintenanceRecords={selectedVehicle.maintenanceRecords}
            onComplete={handleCompleteMaintenance}
            onUpdate={(updatedRecords) => handleSaveMaintenance(updatedRecords)}
          />
        )}

        {/* Edit Modal */}
        {showEditModal && editFormData && (
          <div onClick={closeModals} className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
            <button onClick={closeModals} className="absolute top-2 right-2 text-gray-100">
              <FontAwesomeIcon icon={faTimes} className="w-10 h-10" />
            </button>
            <div onClick={e => e.stopPropagation()} className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto scrollbar-hide">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-xl z-40">
                <h2 className="text-2xl font-bold text-gray-900 text-center">
                  Edit Vehicle - {editFormData.make} {editFormData.model}
                </h2>
              </div>
              <VehicleForm
                formData={editFormData}
                updateField={updateEditField}
                currentStep={currentStep}
                setCurrentStep={setCurrentStep}
                mode="edit"
                onCancel={closeModals}
                onSubmit={saveChanges}
              />
            </div>
          </div>
        )}

        {/* Vehicle Details */}
        <VehicleDetails
          show={showViewModal}
          vehicle={selectedVehicle}
          closeModals={closeModals}
          openEditModal={openEditModal}
          getStatusColor={getStatusColor}
          getStatusText={getStatusText}
          mode="edit"
        />

        {/* Booking Details */}
        {showDetailModal && selectedBooking && (
          <VehicleBookingDetails booking={selectedBooking} onClose={closeDetailModal} />
        )}
      </div>
    </div>
  );
};

export default Inventory;