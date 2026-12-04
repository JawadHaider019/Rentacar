"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFilter,
  faGrip,
  faSearch,
  faTable,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";

// --- Options with strict typing ---
const INVENTORY_STATUSES = ["all", "available", "booked", "maintenance"] as const;
type InventoryStatus = (typeof INVENTORY_STATUSES)[number];

const BOOKING_STATUSES = ["available", "booked"] as const;
type BookingStatus = (typeof BOOKING_STATUSES)[number];

const VEHICLE_TYPES = ["all", "Sedan", "SUV", "Hatchback"] as const;
type VehicleType = (typeof VEHICLE_TYPES)[number];

const SORT_ORDERS = ["asc", "desc"] as const;
type SortOrder = (typeof SORT_ORDERS)[number];

const DISPLAY_MODES = ["grid", "table"] as const;
type DisplayMode = (typeof DISPLAY_MODES)[number];

// --- Filter config ---
export interface FilterConfig {
  searchTerm: string;
  typeFilter: VehicleType;
  statusFilter?: InventoryStatus;
  bookingStatusFilter?: BookingStatus;
  sortOrder: SortOrder;
  viewMode: DisplayMode;
}

export interface FilterProps {
  filters: FilterConfig;
  onFiltersChange: (filters: FilterConfig) => void;
  onClearFilters: () => void;
  showFilters: boolean;
  onShowFiltersChange: (show: boolean) => void;
  mode: "booking" | "inventory";
  resultsCount: number;
  totalCount: number;
}

const VehicleFilters: React.FC<FilterProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
  showFilters,
  onShowFiltersChange,
  mode,
  resultsCount,
  totalCount,
}) => {
  const handleFilterChange = <K extends keyof FilterConfig>(
    key: K,
    value: FilterConfig[K]
  ) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const clearAllFilters = () => {
    onClearFilters();
  };

  return (
    <div
      className={`card p-4 sm:p-6 mb-6 ${
        showFilters ? "block" : "hidden sm:block"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <FontAwesomeIcon icon={faFilter} className="text-gray-400" />
          <span className="hidden sm:inline">Filters</span>
        </h3>
        <div className="flex items-center gap-3">
          <button
            onClick={clearAllFilters}
            className="text-sm text-gray-600 hover:text-gray-900 underline"
          >
            Clear all
          </button>
          <button
            onClick={() => onShowFiltersChange(false)}
            className="sm:hidden text-gray-600 hover:text-gray-900"
          >
            <FontAwesomeIcon icon={faTimes} className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
        {/* Search Filter (hidden on mobile) */}
        <div className="hidden sm:block">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Search
          </label>
          <div className="relative">
            <FontAwesomeIcon
              icon={faSearch}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"
            />
            <input
              type="text"
              placeholder="Search vehicles..."
              value={filters.searchTerm}
              onChange={(e) => handleFilterChange("searchTerm", e.target.value)}
              className="input !pl-9"
              aria-label="Search vehicles"
            />
          </div>
        </div>

        {/* Status Filter */}
        {mode === "inventory" ? (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={filters.statusFilter || "all"}
              onChange={(e) =>
                handleFilterChange(
                  "statusFilter",
                  e.target.value as InventoryStatus
                )
              }
              className="input"
            >
              {INVENTORY_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={filters.bookingStatusFilter || "available"}
              onChange={(e) =>
                handleFilterChange(
                  "bookingStatusFilter",
                  e.target.value as BookingStatus
                )
              }
              className="input"
            >
              {BOOKING_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Vehicle Type
          </label>
          <select
            value={filters.typeFilter}
            onChange={(e) =>
              handleFilterChange("typeFilter", e.target.value as VehicleType)
            }
            className="input"
          >
            {VEHICLE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type === "all" ? "All Types" : type}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Order */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sort by Date
          </label>
          <select
            value={filters.sortOrder}
            onChange={(e) =>
              handleFilterChange("sortOrder", e.target.value as SortOrder)
            }
            className="input"
          >
            {SORT_ORDERS.map((order) => (
              <option key={order} value={order}>
                {order === "desc" ? "Newest First" : "Oldest First"}
              </option>
            ))}
          </select>
        </div>

        {/* View Toggle */}
        <div
          className={
            mode === "inventory"
              ? "sm:col-span-2 lg:col-span-1"
              : "sm:col-span-2 lg:col-span-1"
          }
        >
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Display
          </label>
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            {DISPLAY_MODES.map((displayMode) => (
              <button
                key={displayMode}
                onClick={() => handleFilterChange("viewMode", displayMode)}
                className={`flex-1 py-2 px-2 sm:px-3 flex items-center justify-center gap-1 sm:gap-2 text-sm ${
                  filters.viewMode === displayMode
                    ? "bg-gradient text-white"
                    : "bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                <FontAwesomeIcon
                  icon={displayMode === "grid" ? faGrip : faTable}
                  className="w-3 h-3 sm:w-4 sm:h-4"
                />
                <span className="hidden xs:inline">
                  {displayMode.charAt(0).toUpperCase() + displayMode.slice(1)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-4 text-sm text-gray-600">
        Showing {resultsCount} of {totalCount} vehicles
      </div>
    </div>
  );
};

export default VehicleFilters;