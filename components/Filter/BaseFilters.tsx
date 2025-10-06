"use client";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faTimes } from "@fortawesome/free-solid-svg-icons";

interface BaseFiltersProps {
  title?: string;
  showFilters: boolean;
  onShowFiltersChange: (show: boolean) => void;
  onClearFilters: () => void;
  resultsCount: number;
  footerLabel?: string; // e.g. "vehicles", "clients"
  children: React.ReactNode;
}

const BaseFilters: React.FC<BaseFiltersProps> = ({
  title = "Filters",
  showFilters,
  onShowFiltersChange,
  onClearFilters,
  resultsCount,
  footerLabel,
  children,
}) => {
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
          <span className="hidden sm:inline">{title}</span>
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

      {/* Grid Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {children}
      </div>

      {/* Results Count */}
      <div className="mt-4 text-sm text-gray-600">
        Showing {resultsCount} {footerLabel}
      </div>
    </div>
  );
};

export default BaseFilters;
