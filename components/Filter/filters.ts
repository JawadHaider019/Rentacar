// types/filters.ts
export const VIEW_MODES = ["vehicles", "clients"] as const;
export type ViewMode = typeof VIEW_MODES[number];

export const CAR_TYPES = ["own", "thirdParty"] as const;
export type CarType = typeof CAR_TYPES[number];

export const INVENTORY_STATUSES = ["all", "available", "booked", "ended", "maintenance"] as const;
export type InventoryStatus = typeof INVENTORY_STATUSES[number];

export const BOOKING_STATUSES = ["available", "booked"] as const;
export type BookingStatus = typeof BOOKING_STATUSES[number];

export const VEHICLE_TYPES = ["all", "Sedan", "SUV", "Hatchback"] as const;
export type VehicleType = typeof VEHICLE_TYPES[number];

export const SORT_ORDERS = ["asc", "desc"] as const;
export type SortOrder = typeof SORT_ORDERS[number];

export const DISPLAY_MODES = ["grid", "table"] as const;
export type DisplayMode = typeof DISPLAY_MODES[number];

export type FilterMode = "records" | "booking" | "inventory";

// Base filter configuration
export interface BaseFilterConfig {
  searchTerm: string;
  sortOrder: SortOrder;
  displayMode: DisplayMode;
}

// Mode-specific extensions
export interface RecordsFilterConfig extends BaseFilterConfig {
  mode: "records";
  viewMode: ViewMode;
  carType?: CarType;
}

export interface VehicleFilterConfig extends BaseFilterConfig {
  mode: "booking" | "inventory";
  typeFilter: VehicleType;
  statusFilter?: InventoryStatus;
  bookingStatusFilter?: BookingStatus;
}

// Union type for all possible filter configs
export type FilterConfig = RecordsFilterConfig | VehicleFilterConfig;

// Component props
export interface FilterComponentProps<T extends FilterConfig> {
  filters: T;
  onFiltersChange: (filters: T) => void;
  onClearFilters: () => void;
  showFilters: boolean;
  onShowFiltersChange: (show: boolean) => void;
  resultsCount: number;
  totalCount?: number;
  customLabels?: Partial<FilterLabels>;
}

// Localization support
export interface FilterLabels {
  searchPlaceholder: string;
  clearAll: string;
  filters: string;
  resultsCount: string;
  view: string;
  sortByDate: string;
  displayMode: string;
  grid: string;
  table: string;
  newestFirst: string;
  oldestFirst: string;
}