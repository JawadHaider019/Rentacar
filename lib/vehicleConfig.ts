
export type Vehicle = {
  [key: string]: any;
  video?: File | undefined;
  insuranceExpiry: string;
  registrationDate: string;
  id?: number;
  make: string;
  model: string;
  year: number;
  type?: string;
  status: "available" | "booked" | "rented" | "ended" | "maintenance";
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
  fuelType: string;
  seats: number;
  image?: string;
  addedDate?: string;
  licensePlate: string;
  color: string;
  mileage: number;
  transmission: "automatic" | "manual";
  vin: string;
  features: string[];
  bodyType: string;
  ownershipType: "self" | "third-party";
  hasInsurance: boolean;
  insuranceProvider?: string;
  insurancePolicyNumber?: string;
  ownerName?: string;
  ownerContact?: string;
  ownerCNIC?: string;
  ownerAddress?: string;
  frontImage?: string;
  backImage?: string;
  leftImage?: string;
  rightImage?: string;
};


export const COLORS = [
  "Black", "White", "Silver", "Gray", "Red", "Blue", "Green",
  "Yellow", "Orange", "Purple", "Brown", "Gold"
];

export const FUEL_TYPES = [
  "Gasoline", "Diesel", "Electric", "Hybrid", "Plug-in Hybrid"
];

export const BODY_TYPES = [
  "Sedan", "SUV", "Hatchback", "Coupe", "Convertible",
  "Minivan", "Pickup Truck", "Sports Car", "Luxury", "Compact"
];

export const YEARS = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i);

export const FEATURE_OPTIONS = [
  "GPS Navigation",
  "Bluetooth",
  "Backup Camera",
  "Sunroof",
  "Leather Seats",
  "Keyless Entry",
  "Parking Sensors",
  "All-Wheel Drive",
];

export const CAR_MAKES: Record<string, string[]> = {
  Toyota: ["Corolla", "Camry", "RAV4", "Highlander", "Yaris"],
  Honda: ["Civic", "Accord", "CR-V", "Pilot", "Fit"],
  Ford: ["Fiesta", "Focus", "Mustang", "Explorer", "F-150"],
  BMW: ["X1", "X3", "X5", "3 Series", "5 Series"],
  Mercedes: ["A-Class", "C-Class", "E-Class", "GLA", "GLC"],
  Audi: ["A3", "A4", "A6", "Q3", "Q5"]
};  
export const initialFormData: Vehicle = {

  make: "",
  model: "",
  year: new Date().getFullYear(),
  licensePlate: "",
  status: "available",
  dailyRate: 0,
  weeklyRate: 0,
  monthlyRate: 0,
  fuelType: "Gasoline",
  seats: 4,
  color: "",
  mileage: 0,
  transmission: "automatic",
  vin: "",
  registrationDate: new Date().toISOString().split("T")[0],
  insuranceExpiry: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split("T")[0],
  features: [],
  bodyType: "",
  ownershipType: "self",
  hasInsurance: false,
  insuranceProvider: "",
  insurancePolicyNumber: "",
  images: [],
  video: undefined
};