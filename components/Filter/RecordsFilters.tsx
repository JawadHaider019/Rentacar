"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFilter,
  faSearch,
  faTimes,
  faGrip,
  faTable,
} from "@fortawesome/free-solid-svg-icons";

// --- Options ---
const VIEWS = ["vehicles", "clients"] as const;
type ViewMode = (typeof VIEWS)[number];

const CAR_TYPES = ["own", "thirdParty"] as const;
type CarType = (typeof CAR_TYPES)[number];

const SORT_ORDERS = ["asc", "desc"] as const;
type SortOrder = (typeof SORT_ORDERS)[number];

const DISPLAY_MODES = ["grid", "table"] as const;
type DisplayMode = (typeof DISPLAY_MODES)[number];

export interface RecordsFilterConfig {
  searchTerm: string;
  viewMode: ViewMode;
  carType?: CarType;
  sortOrder: SortOrder;
  displayMode: DisplayMode;
}

interface RecordsFilterProps {
  filters: RecordsFilterConfig;
  onFiltersChange: (filters: RecordsFilterConfig) => void;
  onClearFilters: () => void;
  showFilters: boolean;
  onShowFiltersChange: (show: boolean) => void;
  resultsCount: number;
}

const RecordsFilters: React.FC<RecordsFilterProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
  showFilters,
  onShowFiltersChange,
  resultsCount,
}) => {
  const handleFilterChange = <K extends keyof RecordsFilterConfig>(
    key: K,
    value: RecordsFilterConfig[K]
  ) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 mb-6 ${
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
            onClick={onClearFilters}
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
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Search
          </label>
          <div className="relative">
            <FontAwesomeIcon
              icon={faSearch}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-3 h-3"
            />
            <input
              type="text"
              placeholder={`Search ${filters.viewMode}`}
              value={filters.searchTerm}
              onChange={(e) => handleFilterChange("searchTerm", e.target.value)}
              className="input text-center"
            />
          </div>
        </div>

        {/* View Mode */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            View
          </label>
          <select
            value={filters.viewMode}
            onChange={(e) =>
              handleFilterChange("viewMode", e.target.value as ViewMode)
            }
            className="input"
          >
            {VIEWS.map((view) => (
              <option key={view} value={view}>
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Car Type (only for vehicles view) */}
        {filters.viewMode === "vehicles" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vehicle Type
            </label>
            <select
              value={filters.carType || "own"}
              onChange={(e) =>
                handleFilterChange("carType", e.target.value as CarType)
              }
              className="input"
            >
              {CAR_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type === "own" ? "Own" : "Third Party"}
                </option>
              ))}
            </select>
          </div>
        )}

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

        {/* Display Mode (Grid / Table) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Display
          </label>
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            {DISPLAY_MODES.map((mode) => (
              <button
                key={mode}
                onClick={() => handleFilterChange("displayMode", mode)}
                className={`flex-1 py-2 px-2 sm:px-3 flex items-center justify-center gap-1 sm:gap-2 text-sm ${
                  filters.displayMode === mode
                    ? "bg-gradient text-white"
                    : "bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                <FontAwesomeIcon
                  icon={mode === "grid" ? faGrip : faTable}
                  className="w-3 h-3 sm:w-4 sm:h-4"
                />
                <span className="hidden xs:inline">
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-4 text-sm text-gray-600">
        Showing {resultsCount}{" "}
        {filters.viewMode === "vehicles" ? "vehicles" : "clients"}
      </div>
    </div>
  );
};

export default RecordsFilters;