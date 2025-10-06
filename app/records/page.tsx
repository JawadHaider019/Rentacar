"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCar, faUser, faBuilding } from "@fortawesome/free-solid-svg-icons";

import VehicleCard from "@/components/Vehicle/VehicleCard";
import VehicleTable from "@/components/Vehicle/VehicleTable";
import { vehiclesData as importedVehiclesData } from "@/lib/vehicleData";
import VehicleDetails from "@/components/Vehicle/VehicleDetails";
import { Vehicle } from "@/lib/vehicleConfig";
import VehicleBookingDetails from "@/components/Vehicle/VehicleBookingDetails";
import { BookingData, Booking } from "@/lib/BookingData";
import MobileSearchBar from "@/components/Filter/MobileSearchBar";
import RecordsFilters, { RecordsFilterConfig } from "@/components/Filter/RecordsFilters";

// Types
interface ThirdPartyOwner {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  vehicleCount: number;
}

// Memoized vehicle data mapping
const mapVehicleData = (vehicles: any[]): Vehicle[] => {
  return vehicles.map(vehicle => ({
    ...vehicle,
    insuranceExpiry: vehicle.insuranceExpiry || "",
    ownershipType: vehicle.ownershipType || "self-owned",
  })) as Vehicle[];
};

// Mock third party owners data
const mockOwners: ThirdPartyOwner[] = [
  {
    id: "owner1",
    name: "John Smith",
    email: "john@example.com",
    phone: "+1234567890",
    address: "123 Main St, City",
    vehicleCount: 2
  },
  {
    id: "owner2",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "+0987654321",
    address: "456 Oak Ave, Town",
    vehicleCount: 1
  }
];

const RecordsPage = () => {
  const [vehicles] = useState<Vehicle[]>(() => mapVehicleData(importedVehiclesData));
  const [showFilters, setShowFilters] = useState(false);
  
  const [selectedBooking, setSelectedBooking] = useState<BookingData | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  
  const [selectedOwner, setSelectedOwner] = useState<string | null>(null);
  const [owners] = useState<ThirdPartyOwner[]>(mockOwners);

  // Use RecordsFilterConfig type
  const [filters, setFilters] = useState<RecordsFilterConfig>({
    searchTerm: "",
    viewMode: "vehicles",
    carType: "own",
    sortOrder: "desc",
    displayMode: "grid",
  });

  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  // Open booking details modal
  const openDetailModal = (vehicle: Vehicle) => {
    const vehicleBooking = Booking.find(booking => booking.vehicleId === vehicle.id);
    
    if (vehicleBooking) {
      setSelectedBooking(vehicleBooking);
      setShowDetailModal(true);
    } else {
      console.log("No booking data found for vehicle:", vehicle.id);
      setSelectedBooking(Booking[0]);
      setShowDetailModal(true);
    }
  };

  const closeDetailModal = () => {
    setSelectedBooking(null);
    setShowDetailModal(false);
  };

  // Open vehicle view modal
  const openViewModal = useCallback((vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setShowViewModal(true);
  }, []);

  const closeViewModal = useCallback(() => {
    setShowViewModal(false);
    setSelectedVehicle(null);
  }, []);

  // Status color and text helpers
  const getStatusColor = useCallback((status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800";
      case "booked":
        return "bg-blue-100 text-blue-800";
      case "maintenance":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  }, []);

  const getStatusText = useCallback((status: string) => {
    switch (status) {
      case "available":
        return "Available";
      case "booked":
        return "Booked";
      case "maintenance":
        return "Under Maintenance";
      default:
        return status;
    }
  }, []);

  // Clear filters
  const clearFilters = useCallback(() => {
    setFilters({
      searchTerm: "",
      viewMode: "vehicles",
      carType: "own",
      sortOrder: "desc",
      displayMode: "grid",
    });
    setSelectedOwner(null);
    setShowFilters(false);
  }, []);

  // Filter vehicles based on selections
  const filteredVehicles = useMemo(() => {
    return vehicles
      .filter((vehicle) => {
        // Skip if not in vehicles view
        if (filters.viewMode !== "vehicles") return false;

        const matchesType = filters.carType === "own" 
          ? vehicle.ownershipType === "self"
          : vehicle.ownershipType === "third-party";

        const matchesSearch = filters.searchTerm === "" ||
          (vehicle.make?.toLowerCase() || "").includes(filters.searchTerm.toLowerCase()) ||
          (vehicle.model?.toLowerCase() || "").includes(filters.searchTerm.toLowerCase()) ||
          (vehicle.licensePlate?.toLowerCase() || "").includes(filters.searchTerm.toLowerCase());

        const matchesOwner = !selectedOwner || vehicle.ownerId === selectedOwner;

        return matchesType && matchesSearch && matchesOwner;
      })
      .sort((a, b) => {
        const dateA = new Date(a.addedDate || "").getTime();
        const dateB = new Date(b.addedDate || "").getTime();
        return filters.sortOrder === "asc" ? dateA - dateB : dateB - dateA;
      });
  }, [vehicles, filters, selectedOwner]);

  // Filter clients/owners based on selections
  const filteredClients = useMemo(() => {
    if (filters.viewMode !== "clients") return [];
    
    return owners
      .filter(owner => {
        const matchesSearch = filters.searchTerm === "" ||
          owner.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          owner.email.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          owner.phone.includes(filters.searchTerm);

        return matchesSearch;
      })
      .sort((a, b) => {
        // Simple sort by name for clients
        return filters.sortOrder === "asc" 
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      });
  }, [owners, filters]);

  // Get owner name by ID
  const getOwnerName = (ownerId: string) => {
    const owner = owners.find(o => o.id === ownerId);
    return owner ? owner.name : 'Unknown Owner';
  };

  // Reset owner selection when view changes
  useEffect(() => {
    if (filters.viewMode !== "vehicles" || filters.carType !== "thirdParty") {
      setSelectedOwner(null);
    }
  }, [filters.viewMode, filters.carType]);

  // Handle body overflow for modals
  useEffect(() => {
    if (showViewModal || showDetailModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [showViewModal, showDetailModal]);

  // Get results count based on current view
  const resultsCount = filters.viewMode === "vehicles" 
    ? filteredVehicles.length 
    : filteredClients.length;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Vehicle Records
            </h1>
            <p className="text-gray-600 mt-1 sm:mt-2 text-sm sm:text-base">
              Manage and view all vehicle records and booking history
            </p>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <MobileSearchBar
          searchTerm={filters.searchTerm}
          onSearchChange={(value) => setFilters(prev => ({ ...prev, searchTerm: value }))}
          onToggleFilters={() => setShowFilters(!showFilters)}
        />

        {/* Records Filters */}
        <RecordsFilters
          filters={filters}
          onFiltersChange={setFilters}
          onClearFilters={clearFilters}
          showFilters={showFilters}
          onShowFiltersChange={setShowFilters}
          resultsCount={resultsCount}
        />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Owners List (only for third party vehicles) */}
          {(filters.viewMode === "vehicles" && filters.carType === "thirdParty" && !selectedOwner) && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <FontAwesomeIcon icon={faUser} className="w-4 h-4 text-purple-500" />
                    Third Party Owners
                  </h3>
                </div>
                <div className="divide-y divide-gray-200">
                  {owners.map(owner => (
                    <button
                      key={owner.id}
                      onClick={() => setSelectedOwner(owner.id)}
                      className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-gray-900">{owner.name}</h4>
                          <p className="text-sm text-gray-600 mt-1">{owner.email}</p>
                          <p className="text-sm text-gray-600">{owner.phone}</p>
                        </div>
                        <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
                          {owner.vehicleCount} cars
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Right Content - Main Display */}
          <div className={`${
            (filters.viewMode === "vehicles" && filters.carType === "thirdParty" && !selectedOwner) 
              ? "lg:col-span-3" 
              : "lg:col-span-full"
          }`}>
            {/* Results Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <FontAwesomeIcon 
                      icon={filters.viewMode === "vehicles" ? faCar : faUser} 
                      className={`w-4 h-4 ${
                        filters.viewMode === "vehicles" ? "text-blue-500" : "text-purple-500"
                      }`} 
                    />
                    {filters.viewMode === "vehicles" ? (
                      selectedOwner 
                        ? `${getOwnerName(selectedOwner)}'s Vehicles` 
                        : filters.carType === "own" 
                          ? "Self Owned Vehicles" 
                          : "Third Party Vehicles"
                    ) : (
                      "Clients"
                    )}
                    <span className="bg-gray-100 text-gray-600 text-sm px-2 py-1 rounded-full ml-2">
                      {resultsCount}
                    </span>
                  </h2>
                  {selectedOwner && (
                    <button
                      onClick={() => setSelectedOwner(null)}
                      className="text-sm text-blue-600 hover:text-blue-800 mt-1"
                    >
                      ← Back to Owners
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Content Display */}
            {filters.viewMode === "vehicles" ? (
              /* Vehicles Display */
              filters.displayMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                  {filteredVehicles.length === 0 ? (
                    <div className="col-span-full text-center py-12">
                      <div className="text-4xl text-gray-300">
                        {filters.carType === "own" ? "🏢" : "👥"}
                      </div>
                      <p className="text-gray-500 mt-4">
                        No {filters.carType === "own" ? "self-owned" : "third-party"} vehicles found.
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
                        openViewModal={openViewModal}
                        openDetailModal={() => openDetailModal(vehicle)}
                          mode="default"
                      />
                    ))
                  )}
                </div>
              ) : (
                <VehicleTable
                  vehicles={filteredVehicles}
                  clearFilters={clearFilters}
                 openViewModal={openViewModal}
                  openDetailModal={openDetailModal}
                  mode="default"
                />
              )
            ) : (
              /* Clients Display */
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Clients List</h3>
                  {filteredClients.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-4xl text-gray-300">👤</div>
                      <p className="text-gray-500 mt-2">No clients found.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredClients.map(client => (
                        <div key={client.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                              <FontAwesomeIcon icon={faUser} className="text-purple-600 w-5 h-5" />
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">{client.name}</h4>
                              <p className="text-sm text-gray-600">{client.email}</p>
                              <p className="text-sm text-gray-600">{client.phone}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
                              {client.vehicleCount} vehicles
                            </span>
                            <p className="text-sm text-gray-600 mt-1">{client.address}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* View Vehicle Modal */}
        <VehicleDetails
          show={showViewModal}
          vehicle={selectedVehicle}
          closeModals={closeViewModal}
          openEditModal={() => { }}
          getStatusColor={getStatusColor}
          getStatusText={getStatusText}
          mode="default"
        />

        {/* Booking Details Modal */}
        {showDetailModal && selectedBooking && (
          <VehicleBookingDetails
            booking={selectedBooking}
            onClose={closeDetailModal}
          />
        )}
      </div>
    </div>
  );
};

export default RecordsPage;