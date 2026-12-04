"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCar, faUser, faBuilding, faUsers, faCalendar, faReceipt, faArrowLeft, faHistory, faFilter, faSearch, faCrown, faHandshake } from "@fortawesome/free-solid-svg-icons";

import VehicleCard from "@/components/Vehicle/VehicleCard";
import VehicleTable from "@/components/Vehicle/VehicleTable";
import VehicleDetails from "@/components/Vehicle/VehicleDetails";
import { Vehicle } from "@/lib/vehicleConfig";
import VehicleBookingDetails from "@/components/Vehicle/VehicleBookingDetails";
import { BookingData } from "@/lib/BookingData";
import RecordsFilters, { RecordsFilterConfig } from "@/components/Filter/RecordsFilters";
import { useRental } from "@/components/Providers/RentalContext";

// Extended Types
interface ThirdPartyOwner {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  vehicleCount: number;
  joinedDate: string;
  type: "third-party";
}

interface OwnOwner {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  vehicleCount: number;
  joinedDate: string;
  type: "own";
}

type Owner = ThirdPartyOwner | OwnOwner;

interface VehicleBookingRecord {
  id: string;
  vehicleId: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  bookingDate: string;
  startDate: string;
  endDate: string;
  totalAmount: number;
  status: "confirmed" | "pending" | "cancelled" | "completed";
  paymentStatus: "paid" | "pending" | "refunded";
  pickupLocation?: string;
  dropoffLocation?: string;
  notes?: string;
}

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  totalBookings: number;
  memberSince: string;
}

// Enhanced filter configuration
interface EnhancedRecordsFilterConfig {
  searchTerm: string;
  viewMode: "vehicles" | "clients" | "bookings" | "owners";
  carType: "all" | "own" | "thirdParty";
  ownerType: "all" | "own" | "third-party";
  statusFilter: "all" | "available" | "booked" | "maintenance";
  bookingStatusFilter: "all" | "confirmed" | "pending" | "cancelled" | "completed";
  paymentStatusFilter: "all" | "paid" | "pending" | "refunded";
  sortOrder: "asc" | "desc";
  displayMode: "grid" | "table";
  dateRange: {
    start: string;
    end: string;
  };
}

// Memoized vehicle data mapping
const mapVehicleData = (vehicles: any[]): Vehicle[] => {
  return vehicles.map(vehicle => ({
    ...vehicle,
    insuranceExpiry: vehicle.insuranceExpiry || "",
    ownershipType: vehicle.ownershipType || "self-owned",
    ownerId: vehicle.ownerId || null,
  })) as Vehicle[];
};

// Convert BookingData to VehicleBookingRecord format
const convertBookingToRecord = (booking: BookingData): VehicleBookingRecord => ({
  id: booking.id?.toString() || `booking-${Math.random()}`,
  vehicleId: booking.vehicleId.toString(),
  clientName: booking.fullName,
  clientEmail: booking.email,
  clientPhone: booking.phone,
  bookingDate: booking.startDateTime.split('T')[0],
  startDate: booking.startDateTime.split('T')[0],
  endDate: booking.endDateTime.split('T')[0],
  totalAmount: booking.totalPrice || 0,
  status: "completed" as const,
  paymentStatus: "paid" as const,
  pickupLocation: booking.destinationLocation,
  dropoffLocation: booking.destinationLocation,
  notes: booking.notes
});

// Mock owners data with both types
const mockOwners: Owner[] = [
  {
    id: "own-1",
    name: "Company Fleet",
    email: "fleet@company.com",
    phone: "+1234567890",
    address: "123 Company HQ, Business District",
    vehicleCount: 8,
    joinedDate: "2022-01-01",
    type: "own"
  },
  {
    id: "owner1",
    name: "John Smith",
    email: "john@example.com",
    phone: "+1234567891",
    address: "123 Main St, City, State 12345",
    vehicleCount: 2,
    joinedDate: "2023-01-15",
    type: "third-party"
  },
  {
    id: "owner2",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    phone: "+0987654321",
    address: "456 Oak Ave, Town, State 67890",
    vehicleCount: 1,
    joinedDate: "2023-03-20",
    type: "third-party"
  },
  {
    id: "owner3",
    name: "Mike Wilson",
    email: "mike@example.com",
    phone: "+1122334455",
    address: "789 Pine Rd, Village, State 54321",
    vehicleCount: 3,
    joinedDate: "2023-02-10",
    type: "third-party"
  }
];

// Mock clients data
const mockClients: Client[] = [
  {
    id: "client1",
    name: "Alice Brown",
    email: "alice@example.com",
    phone: "+1112223333",
    address: "321 Elm St, City, State 11111",
    totalBookings: 5,
    memberSince: "2023-01-10"
  },
  {
    id: "client2",
    name: "Bob Wilson",
    email: "bob@example.com",
    phone: "+4445556666",
    address: "654 Maple Ave, Town, State 22222",
    totalBookings: 3,
    memberSince: "2023-02-15"
  },
  {
    id: "client3",
    name: "Carol Davis",
    email: "carol@example.com",
    phone: "+7778889999",
    address: "987 Birch Rd, Village, State 33333",
    totalBookings: 7,
    memberSince: "2023-01-25"
  }
];

// Enhanced Filters Component that extends the original RecordsFilters
const EnhancedRecordsFilters: React.FC<{
  filters: EnhancedRecordsFilterConfig;
  onFiltersChange: (filters: EnhancedRecordsFilterConfig) => void;
  onClearFilters: () => void;
  showFilters: boolean;
  onShowFiltersChange: (show: boolean) => void;
  resultsCount: number;
}> = ({ filters, onFiltersChange, onClearFilters, showFilters, onShowFiltersChange, resultsCount }) => {
  
  const handleViewModeChange = (viewMode: "vehicles" | "clients" | "bookings" | "owners") => {
    onFiltersChange({ ...filters, viewMode });
  };

  const handleSearchChange = (searchTerm: string) => {
    onFiltersChange({ ...filters, searchTerm });
  };

  const handleCarTypeChange = (carType: "all" | "own" | "thirdParty") => {
    onFiltersChange({ ...filters, carType });
  };

  const handleSortOrderChange = (sortOrder: "asc" | "desc") => {
    onFiltersChange({ ...filters, sortOrder });
  };

  const handleDisplayModeChange = (displayMode: "grid" | "table") => {
    onFiltersChange({ ...filters, displayMode });
  };

  // Convert our enhanced filters to the original RecordsFilters format
  const convertedFilters: RecordsFilterConfig = {
    searchTerm: filters.searchTerm,
    viewMode: filters.viewMode === "clients" ? "clients" : "vehicles",
    carType: filters.carType === "all" ? undefined : filters.carType,
    sortOrder: filters.sortOrder,
    displayMode: filters.displayMode,
  };

  const handleOriginalFiltersChange = (newFilters: RecordsFilterConfig) => {
    onFiltersChange({
      ...filters,
      ...newFilters
    });
  };

  return (
    <div className="space-y-4">
      {/* Custom View Mode Selector */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleViewModeChange("vehicles")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              filters.viewMode === "vehicles" 
                ? "bg-gradient text-white shadow-sm" 
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <FontAwesomeIcon icon={faCar} className="w-4 h-4" />
            Vehicles
          </button>
          <button
            onClick={() => handleViewModeChange("clients")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              filters.viewMode === "clients" 
                ? "bg-gradient text-white shadow-sm" 
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <FontAwesomeIcon icon={faUsers} className="w-4 h-4" />
            Clients
          </button>
          <button
            onClick={() => handleViewModeChange("bookings")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              filters.viewMode === "bookings" 
                ? "bg-gradient text-white shadow-sm" 
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <FontAwesomeIcon icon={faCalendar} className="w-4 h-4" />
            Bookings
          </button>
          <button
            onClick={() => handleViewModeChange("owners")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              filters.viewMode === "owners" 
                ? "bg-gradient text-white shadow-sm" 
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            <FontAwesomeIcon icon={faBuilding} className="w-4 h-4" />
            Owners
          </button>
        </div>
      </div>

      {/* View-specific filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Owner Type Filter (for owners view) */}
          {filters.viewMode === "owners" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Owner Type</label>
              <select
                value={filters.ownerType}
                onChange={(e) => onFiltersChange({ ...filters, ownerType: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Owners</option>
                <option value="own">Company Owned</option>
                <option value="third-party">Third Party</option>
              </select>
            </div>
          )}

          {/* Status Filter (for vehicles view) */}
          {filters.viewMode === "vehicles" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={filters.statusFilter}
                onChange={(e) => onFiltersChange({ ...filters, statusFilter: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="available">Available</option>
                <option value="booked">Booked</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
          )}

          {/* Booking Status Filter (for bookings view) */}
          {filters.viewMode === "bookings" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Booking Status</label>
              <select
                value={filters.bookingStatusFilter}
                onChange={(e) => onFiltersChange({ ...filters, bookingStatusFilter: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="confirmed">Confirmed</option>
                <option value="pending">Pending</option>
                <option value="cancelled">Cancelled</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          )}

          {/* Payment Status Filter (for bookings view) */}
          {filters.viewMode === "bookings" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Payment Status</label>
              <select
                value={filters.paymentStatusFilter}
                onChange={(e) => onFiltersChange({ ...filters, paymentStatusFilter: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Payments</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="refunded">Refunded</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Original RecordsFilters for common filter options */}
      <RecordsFilters
        filters={convertedFilters}
        onFiltersChange={handleOriginalFiltersChange}
        onClearFilters={onClearFilters}
        showFilters={showFilters}
        onShowFiltersChange={onShowFiltersChange}
        resultsCount={resultsCount}
      />
    </div>
  );
};

// Mobile Search Bar Component
const MobileSearchBar: React.FC<{
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onToggleFilters: () => void;
}> = ({ searchTerm, onSearchChange, onToggleFilters }) => {
  return (
    <div className="lg:hidden bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FontAwesomeIcon icon={faSearch} className="text-gray-400 w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <button
          onClick={onToggleFilters}
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          <FontAwesomeIcon icon={faFilter} className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const RecordsPage = () => {
  const { vehicles: rawVehicles, bookings } = useRental();
  const vehicles = useMemo(() => mapVehicleData(rawVehicles), [rawVehicles]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<BookingData | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedOwner, setSelectedOwner] = useState<string | null>(null);
  const [selectedClient, setSelectedClient] = useState<string | null>(null);
  const [selectedVehicleDetail, setSelectedVehicleDetail] = useState<string | null>(null);
  const [owners] = useState<Owner[]>(mockOwners);
  const [clients] = useState<Client[]>(mockClients);
  
  // Convert Booking data to VehicleBookingRecord format
  const bookingRecords = useMemo<VehicleBookingRecord[]>(
    () => bookings.map(convertBookingToRecord),
    [bookings]
  );

  // Enhanced filters state
  const [filters, setFilters] = useState<EnhancedRecordsFilterConfig>({
    searchTerm: "",
    viewMode: "vehicles",
    carType: "all",
    ownerType: "all",
    statusFilter: "all",
    bookingStatusFilter: "all",
    paymentStatusFilter: "all",
    sortOrder: "desc",
    displayMode: "grid",
    dateRange: { start: "", end: "" }
  });

  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  // Safe ID getter
  const getVehicleId = (vehicle: Vehicle): string => {
    return vehicle.id?.toString() || `vehicle-${Math.random()}`;
  };

  // Open booking details modal
  const openDetailModal = (booking: VehicleBookingRecord) => {
    const originalBooking = bookings.find(b => 
      b.id?.toString() === booking.id || 
      `booking-${b.id}` === booking.id
    );
    
    if (originalBooking) {
      setSelectedBooking(originalBooking);
      setShowDetailModal(true);
    } else if (bookings[0]) {
      setSelectedBooking(bookings[0]);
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
      case "completed":
      case "paid":
        return "bg-green-100 text-green-800";
      case "booked":
      case "confirmed":
        return "bg-blue-100 text-blue-800";
      case "maintenance":
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "refunded":
        return "bg-purple-100 text-purple-800";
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
      case "confirmed":
        return "Confirmed";
      case "pending":
        return "Pending";
      case "cancelled":
        return "Cancelled";
      case "completed":
        return "Completed";
      case "paid":
        return "Paid";
      case "refunded":
        return "Refunded";
      default:
        return status;
    }
  }, []);

  // Clear all filters and selections
  const clearFilters = useCallback(() => {
    setFilters({
      searchTerm: "",
      viewMode: "vehicles",
      carType: "all",
      ownerType: "all",
      statusFilter: "all",
      bookingStatusFilter: "all",
      paymentStatusFilter: "all",
      sortOrder: "desc",
      displayMode: "grid",
      dateRange: { start: "", end: "" }
    });
    setSelectedOwner(null);
    setSelectedClient(null);
    setSelectedVehicleDetail(null);
    setShowFilters(false);
  }, []);

  // Filter vehicles based on selections
  const filteredVehicles = useMemo(() => {
    return vehicles
      .filter((vehicle) => {
        if (filters.viewMode !== "vehicles") return false;

        const matchesType = 
          filters.carType === "all" ||
          (filters.carType === "own" && vehicle.ownershipType === "self") ||
          (filters.carType === "thirdParty" && vehicle.ownershipType === "third-party");

        const matchesStatus = 
          filters.statusFilter === "all" || 
          vehicle.status === filters.statusFilter;

        const matchesSearch = filters.searchTerm === "" ||
          (vehicle.make?.toLowerCase() || "").includes(filters.searchTerm.toLowerCase()) ||
          (vehicle.model?.toLowerCase() || "").includes(filters.searchTerm.toLowerCase()) ||
          (vehicle.licensePlate?.toLowerCase() || "").includes(filters.searchTerm.toLowerCase());

        const matchesOwner = !selectedOwner || vehicle.ownerId === selectedOwner;

        return matchesType && matchesStatus && matchesSearch && matchesOwner;
      })
      .sort((a, b) => {
        const dateA = new Date(a.addedDate || "").getTime();
        const dateB = new Date(b.addedDate || "").getTime();
        return filters.sortOrder === "asc" ? dateA - dateB : dateB - dateA;
      });
  }, [vehicles, filters, selectedOwner]);

  // Filter clients based on selections
  const filteredClients = useMemo(() => {
    if (filters.viewMode !== "clients") return [];
    
    return clients
      .filter(client => {
        const matchesSearch = filters.searchTerm === "" ||
          client.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          client.email.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          client.phone.includes(filters.searchTerm);

        return matchesSearch;
      })
      .sort((a, b) => {
        return filters.sortOrder === "asc" 
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      });
  }, [clients, filters]);

  // Filter booking records based on selections
  const filteredBookings = useMemo(() => {
    if (filters.viewMode !== "bookings") return [];
    
    return bookingRecords
      .filter(booking => {
        const matchesSearch = filters.searchTerm === "" ||
          booking.clientName.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          booking.clientEmail.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          booking.clientPhone.includes(filters.searchTerm);

        const matchesBookingStatus = 
          filters.bookingStatusFilter === "all" || 
          booking.status === filters.bookingStatusFilter;

        const matchesPaymentStatus = 
          filters.paymentStatusFilter === "all" || 
          booking.paymentStatus === filters.paymentStatusFilter;

        return matchesSearch && matchesBookingStatus && matchesPaymentStatus;
      })
      .sort((a, b) => {
        const dateA = new Date(a.bookingDate).getTime();
        const dateB = new Date(b.bookingDate).getTime();
        return filters.sortOrder === "asc" ? dateA - dateB : dateB - dateA;
      });
  }, [bookingRecords, filters]);

  // Filter owners based on selections
  const filteredOwners = useMemo(() => {
    if (filters.viewMode !== "owners") return [];
    
    return owners
      .filter(owner => {
        const matchesType = 
          filters.ownerType === "all" || 
          owner.type === filters.ownerType;

        const matchesSearch = filters.searchTerm === "" ||
          owner.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          owner.email.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
          owner.phone.includes(filters.searchTerm);

        return matchesType && matchesSearch;
      })
      .sort((a, b) => {
        return filters.sortOrder === "asc" 
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      });
  }, [owners, filters]);

  // Get owner's vehicles
  const getOwnerVehicles = useCallback((ownerId: string) => {
    return vehicles.filter(vehicle => vehicle.ownerId === ownerId);
  }, [vehicles]);

  // Get client's bookings
  const getClientBookings = useCallback((clientName: string) => {
    return bookingRecords.filter(booking => booking.clientName === clientName);
  }, [bookingRecords]);

  // Get vehicle's bookings
  const getVehicleBookings = useCallback((vehicleId: string) => {
    return bookingRecords.filter(booking => {
      const bookingVehicleId = booking.vehicleId.toString();
      const searchVehicleId = vehicleId.toString();
      return bookingVehicleId === searchVehicleId;
    });
  }, [bookingRecords]);

  // Get owner by ID
  const getOwnerDetails = (ownerId: string) => {
    return owners.find(o => o.id === ownerId);
  };

  // Get vehicle details by ID
  const getVehicleDetails = (vehicleId: string) => {
    const vehicle = vehicles.find(v => {
      const vehicleIdStr = v.id?.toString();
      return vehicleIdStr === vehicleId.toString();
    });
    return vehicle ? vehicle : null;
  };

  // Get client by name
  const getClientDetails = (clientName: string) => {
    return clients.find(c => c.name === clientName);
  };

  // Get owner icon based on type
  const getOwnerIcon = (owner: Owner) => {
    return owner.type === "own" ? faCrown : faHandshake;
  };

  // Get owner icon color based on type
  const getOwnerIconColor = (owner: Owner) => {
    return owner.type === "own" ? "text-yellow-600" : "text-blue-600";
  };

  // Get owner background color based on type
  const getOwnerBgColor = (owner: Owner) => {
    return owner.type === "own" ? "bg-yellow-100" : "bg-blue-100";
  };

  // Reset selections when view changes
  useEffect(() => {
    if (filters.viewMode !== "vehicles" || filters.carType !== "thirdParty") {
      setSelectedOwner(null);
    }
    if (filters.viewMode !== "clients") {
      setSelectedClient(null);
    }
    if (filters.viewMode !== "owners") {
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
  const resultsCount = useMemo(() => {
    switch (filters.viewMode) {
      case "vehicles":
        return filteredVehicles.length;
      case "clients":
        return selectedClient ? getClientBookings(selectedClient).length : filteredClients.length;
      case "bookings":
        return filteredBookings.length;
      case "owners":
        return filteredOwners.length;
      default:
        return 0;
    }
  }, [filters.viewMode, filteredVehicles.length, filteredClients.length, filteredBookings.length, filteredOwners.length, selectedClient, getClientBookings]);

  // Get view mode icon
  const getViewModeIcon = () => {
    switch (filters.viewMode) {
      case "vehicles":
        return faCar;
      case "clients":
        return faUsers;
      case "bookings":
        return faCalendar;
      case "owners":
        return faBuilding;
      default:
        return faCar;
    }
  };

  // Get view mode icon color
  const getViewModeIconColor = () => {
    switch (filters.viewMode) {
      case "vehicles":
        return "text-blue-500";
      case "clients":
        return "text-purple-500";
      case "bookings":
        return "text-green-500";
      case "owners":
        return "text-orange-500";
      default:
        return "text-blue-500";
    }
  };

  // Get view mode title
  const getViewModeTitle = () => {
    switch (filters.viewMode) {
      case "vehicles":
        if (selectedVehicleDetail) {
          const vehicle = getVehicleDetails(selectedVehicleDetail);
          return vehicle ? `Booking History - ${vehicle.make} ${vehicle.model}` : "Vehicle Booking History";
        }
        return selectedOwner 
          ? `${getOwnerDetails(selectedOwner)?.name}'s Vehicles` 
          : filters.carType === "own" 
            ? "Company Owned Vehicles" 
            : filters.carType === "thirdParty"
              ? "Third Party Vehicles"
              : "All Vehicles";
      case "clients":
        return selectedClient ? `${selectedClient}'s Booking History` : "Clients";
      case "bookings":
        return "All Booking Records";
      case "owners":
        return selectedOwner ? `${getOwnerDetails(selectedOwner)?.name}'s Details` : "Vehicle Owners";
      default:
        return "Vehicle Records";
    }
  };

  // Render Owner Detail View
  const renderOwnerDetail = (ownerId: string) => {
    const owner = getOwnerDetails(ownerId);
    if (!owner) return null;

    const ownerVehicles = getOwnerVehicles(ownerId);

    return (
      <div className="space-y-6">
        {/* Owner Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">Owner Information</h3>
            <button
              onClick={() => setSelectedOwner(null)}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4" />
              Back to Owners
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <FontAwesomeIcon 
                  icon={getOwnerIcon(owner)} 
                  className={`w-5 h-5 ${getOwnerIconColor(owner)}`} 
                />
                <p><strong>Name:</strong> {owner.name}</p>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getOwnerBgColor(owner)} ${getOwnerIconColor(owner)}`}>
                  {owner.type === "own" ? "Company Owned" : "Third Party"}
                </span>
              </div>
              <p><strong>Email:</strong> {owner.email}</p>
              <p><strong>Phone:</strong> {owner.phone}</p>
            </div>
            <div>
              <p><strong>Address:</strong> {owner.address}</p>
              <p><strong>Joined:</strong> {new Date(owner.joinedDate).toLocaleDateString()}</p>
              <p><strong>Total Vehicles:</strong> {owner.vehicleCount}</p>
            </div>
          </div>
        </div>

        {/* Owner's Vehicles */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Owner's Vehicles</h3>
          {ownerVehicles.length === 0 ? (
            <p className="text-gray-500">No vehicles found for this owner.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ownerVehicles.map(vehicle => (
                <div key={getVehicleId(vehicle)} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-900">{vehicle.make} {vehicle.model}</h4>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(vehicle.status)}`}>
                      {getStatusText(vehicle.status)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">License: {vehicle.licensePlate}</p>
                  <p className="text-sm text-gray-600 mb-3">Year: {vehicle.year}</p>
                  <button
                    onClick={() => setSelectedVehicleDetail(getVehicleId(vehicle))}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    View Booking History
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // Render Client Detail View
  const renderClientDetail = (clientName: string) => {
    const client = getClientDetails(clientName);
    const clientBookings = getClientBookings(clientName);

    return (
      <div className="space-y-6">
        {/* Client Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">Client Information</h3>
            <button
              onClick={() => setSelectedClient(null)}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4" />
              Back to Clients
            </button>
          </div>
          {client && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p><strong>Name:</strong> {client.name}</p>
                <p><strong>Email:</strong> {client.email}</p>
                <p><strong>Phone:</strong> {client.phone}</p>
              </div>
              <div>
                <p><strong>Address:</strong> {client.address}</p>
                <p><strong>Member Since:</strong> {new Date(client.memberSince).toLocaleDateString()}</p>
                <p><strong>Total Bookings:</strong> {client.totalBookings}</p>
              </div>
            </div>
          )}
        </div>

        {/* Client's Booking History */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Booking History</h3>
          {clientBookings.length === 0 ? (
            <p className="text-gray-500">No booking history found for this client.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Vehicle</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Booking Date</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Trip Dates</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Amount</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {clientBookings.map(booking => {
                    const vehicle = getVehicleDetails(booking.vehicleId);
                    return (
                      <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          {vehicle ? (
                            <div>
                              <p className="font-medium text-gray-900">{vehicle.make} {vehicle.model}</p>
                              <p className="text-sm text-gray-600">{vehicle.licensePlate}</p>
                            </div>
                          ) : (
                            <p className="text-gray-500">Unknown Vehicle</p>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-gray-900">{new Date(booking.bookingDate).toLocaleDateString()}</p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="text-gray-900">
                            {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                          </p>
                        </td>
                        <td className="py-3 px-4">
                          <p className="font-medium text-gray-900">${booking.totalAmount}</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                            {getStatusText(booking.status)}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <button
                            onClick={() => openDetailModal(booking)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Render Vehicle Booking History
  const renderVehicleBookingHistory = (vehicleId: string) => {
    const vehicle = getVehicleDetails(vehicleId);
    const vehicleBookings = getVehicleBookings(vehicleId);

    return (
      <div className="space-y-6">
        {/* Vehicle Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">Vehicle Information</h3>
            <button
              onClick={() => setSelectedVehicleDetail(null)}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4" />
              Back to Vehicles
            </button>
          </div>
          {vehicle && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p><strong>Vehicle:</strong> {vehicle.make} {vehicle.model} ({vehicle.year})</p>
                <p><strong>License Plate:</strong> {vehicle.licensePlate}</p>
                <p><strong>VIN:</strong> {vehicle.vin}</p>
              </div>
              <div>
                <p><strong>Color:</strong> {vehicle.color}</p>
                <p><strong>Status:</strong> 
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ml-2 ${getStatusColor(vehicle.status)}`}>
                    {getStatusText(vehicle.status)}
                  </span>
                </p>
                <p><strong>Ownership:</strong> {vehicle.ownershipType === 'self' ? 'Company Owned' : 'Third Party'}</p>
              </div>
            </div>
          )}
        </div>

        {/* Vehicle's Booking History */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Booking History</h3>
          {vehicleBookings.length === 0 ? (
            <p className="text-gray-500">No booking history found for this vehicle.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Client</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Booking Date</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Trip Dates</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Amount</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Payment</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicleBookings.map(booking => (
                    <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-gray-900">{booking.clientName}</p>
                          <p className="text-sm text-gray-600">{booking.clientEmail}</p>
                          <p className="text-sm text-gray-600">{booking.clientPhone}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-gray-900">{new Date(booking.bookingDate).toLocaleDateString()}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-gray-900">
                          {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-medium text-gray-900">${booking.totalAmount}</p>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                          {getStatusText(booking.status)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.paymentStatus)}`}>
                          {getStatusText(booking.paymentStatus)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => openDetailModal(booking)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Render Owners List
  const renderOwnersList = () => (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {filters.ownerType === "own" ? "Company Owners" : 
           filters.ownerType === "third-party" ? "Third Party Owners" : 
           "All Vehicle Owners"}
        </h3>
        {filteredOwners.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl text-gray-300">🏢</div>
            <p className="text-gray-500 mt-2">No owners found.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOwners.map(owner => (
              <div key={owner.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                   onClick={() => setSelectedOwner(owner.id)}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${getOwnerBgColor(owner)} rounded-full flex items-center justify-center`}>
                    <FontAwesomeIcon icon={getOwnerIcon(owner)} className={`w-5 h-5 ${getOwnerIconColor(owner)}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium text-gray-900">{owner.name}</h4>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getOwnerBgColor(owner)} ${getOwnerIconColor(owner)}`}>
                        {owner.type === "own" ? "Company" : "Third Party"}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{owner.email}</p>
                    <p className="text-sm text-gray-600">{owner.phone}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded-full ${getOwnerBgColor(owner)} ${getOwnerIconColor(owner)}`}>
                    {owner.vehicleCount} vehicles
                  </span>
                  <p className="text-sm text-gray-600 mt-1">Joined {new Date(owner.joinedDate).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f6f8] p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <p className="eyebrow text-emerald-800">Audit & Ledger</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-0.5">
              Fleet & Client Records
            </h1>
            <p className="text-slate-500 mt-1 text-sm">
              Inspect vehicle ownership, client profiles, booking history, and partner owners
            </p>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <MobileSearchBar
          searchTerm={filters.searchTerm}
          onSearchChange={(value) => setFilters(prev => ({ ...prev, searchTerm: value }))}
          onToggleFilters={() => setShowFilters(!showFilters)}
        />

        {/* Enhanced Records Filters */}
        <EnhancedRecordsFilters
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
          {(filters.viewMode === "vehicles" && filters.carType === "thirdParty" && !selectedOwner && !selectedVehicleDetail) && (
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <FontAwesomeIcon icon={faHandshake} className="w-4 h-4 text-blue-500" />
                    Third Party Owners
                  </h3>
                </div>
                <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
                  {owners.filter(owner => owner.type === "third-party").map(owner => (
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
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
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
            (filters.viewMode === "vehicles" && filters.carType === "thirdParty" && !selectedOwner && !selectedVehicleDetail) 
              ? "lg:col-span-3" 
              : "lg:col-span-full"
          }`}>
            {/* Results Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <FontAwesomeIcon 
                      icon={getViewModeIcon()} 
                      className={`w-4 h-4 ${getViewModeIconColor()}`} 
                    />
                    {getViewModeTitle()}
                    <span className="bg-gray-100 text-gray-600 text-sm px-2 py-1 rounded-full ml-2">
                      {resultsCount}
                    </span>
                  </h2>
                  {(selectedOwner || selectedClient || selectedVehicleDetail) && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-blue-600 hover:text-blue-800 mt-1 flex items-center gap-1"
                    >
                      <FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" />
                      Back to {filters.viewMode === "vehicles" ? "Vehicles" : filters.viewMode === "clients" ? "Clients" : filters.viewMode === "owners" ? "Owners" : "Bookings"}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Content Display */}
            {filters.viewMode === "vehicles" ? (
              /* Vehicles Display */
              selectedOwner ? (
                renderOwnerDetail(selectedOwner)
              ) : selectedVehicleDetail ? (
                renderVehicleBookingHistory(selectedVehicleDetail)
              ) : filters.displayMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                  {filteredVehicles.length === 0 ? (
                    <div className="col-span-full text-center py-12">
                      <div className="text-4xl text-gray-300">
                        {filters.carType === "own" ? "👑" : filters.carType === "thirdParty" ? "🤝" : "🚗"}
                      </div>
                      <p className="text-gray-500 mt-4">
                        No {filters.carType === "own" ? "company-owned" : filters.carType === "thirdParty" ? "third-party" : ""} vehicles found.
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
                        key={getVehicleId(vehicle)}
                        vehicle={vehicle}
                        openViewModal={openViewModal}
                        openBookingDetailModal={() => {
                          const booking = bookingRecords.find(b => b.vehicleId === getVehicleId(vehicle));
                          if (booking) openDetailModal(booking);
                        }}
                        mode="default"
                        onViewBookingHistory={() => setSelectedVehicleDetail(getVehicleId(vehicle))}
                      />
                    ))
                  )}
                </div>
              ) : (
                <VehicleTable
                  vehicles={filteredVehicles}
                  openViewModal={openViewModal}
                  openBookingDetailModal={(vehicle) => {
                    const booking = bookingRecords.find(b => b.vehicleId === getVehicleId(vehicle));
                    if (booking) openDetailModal(booking);
                  }}
                  mode="default"
                  onViewBookingHistory={(vehicleId) => setSelectedVehicleDetail(vehicleId.toString())}
                />
              )
            ) : filters.viewMode === "clients" ? (
              /* Clients Display */
              selectedClient ? (
                renderClientDetail(selectedClient)
              ) : (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Clients</h3>
                    {filteredClients.length === 0 ? (
                      <div className="text-center py-8">
                        <div className="text-4xl text-gray-300">👤</div>
                        <p className="text-gray-500 mt-2">No clients found.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {filteredClients.map(client => (
                          <div key={client.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                               onClick={() => setSelectedClient(client.name)}>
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
                                {client.totalBookings} bookings
                              </span>
                              <p className="text-sm text-gray-600 mt-1">Member since {new Date(client.memberSince).toLocaleDateString()}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            ) : filters.viewMode === "bookings" ? (
              /* Bookings Display */
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">All Booking Records</h3>
                  {filteredBookings.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-4xl text-gray-300">📋</div>
                      <p className="text-gray-500 mt-2">No booking records found.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Client</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Vehicle</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Booking Date</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Trip Dates</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Amount</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Payment</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredBookings.map(booking => {
                            const vehicle = getVehicleDetails(booking.vehicleId);
                            return (
                              <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                                <td className="py-3 px-4">
                                  <div>
                                    <p className="font-medium text-gray-900">{booking.clientName}</p>
                                    <p className="text-sm text-gray-600">{booking.clientEmail}</p>
                                  </div>
                                </td>
                                <td className="py-3 px-4">
                                  {vehicle ? (
                                    <div>
                                      <p className="font-medium text-gray-900">{vehicle.make} {vehicle.model}</p>
                                      <p className="text-sm text-gray-600">{vehicle.licensePlate}</p>
                                    </div>
                                  ) : (
                                    <p className="text-gray-500">Unknown Vehicle</p>
                                  )}
                                </td>
                                <td className="py-3 px-4">
                                  <p className="text-gray-900">{new Date(booking.bookingDate).toLocaleDateString()}</p>
                                </td>
                                <td className="py-3 px-4">
                                  <p className="text-gray-900">
                                    {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                                  </p>
                                </td>
                                <td className="py-3 px-4">
                                  <p className="font-medium text-gray-900">${booking.totalAmount}</p>
                                </td>
                                <td className="py-3 px-4">
                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                                    {getStatusText(booking.status)}
                                  </span>
                                </td>
                                <td className="py-3 px-4">
                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.paymentStatus)}`}>
                                    {getStatusText(booking.paymentStatus)}
                                  </span>
                                </td>
                                <td className="py-3 px-4">
                                  <button
                                    onClick={() => openDetailModal(booking)}
                                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                  >
                                    View Details
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Owners Display */
              selectedOwner ? (
                renderOwnerDetail(selectedOwner)
              ) : (
                renderOwnersList()
              )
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