// data/vehicles.ts
import { Booking, BookingData } from "./BookingData";

// ---------- Maintenance ----------
export interface Issue {
  id: number;
  description: string;
  estimatedCost: number;
  actualCost?: number;
  isCompleted?: boolean;
}

export interface MaintenanceRecord {
  id: number;
  shopName: string;
  date: string;              // start date
  expectedEndDate: string;   // expected completion date
  estimatedCost: number;
  actualCost?: number;
  status: "in-progress" | "completed";
  issues: Issue[];
  billImage?: string;
}

// ---------- Vehicle ----------
export interface Vehicle {
  id: number;
  make: string;
  model: string;
  year: number;
  type: string;
  status: "available" | "booked" | "ended" | "maintenance";
  maintenanceRecords?: MaintenanceRecord[];
  dailyRate: number;
  weeklyRate: number;
  monthlyRate: number;
  fuelType: string;
  seats: number;
  image: string;
  addedDate: string;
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
  insuranceExpiry?: string;
  registrationDate?: string;
  ownerName?: string;
  ownerContact?: string;
  ownerCNIC?: string;
  ownerAddress?: string;
  video?: File | undefined;
  booking?: BookingData | null;
}

// ---------- Sample dataset ----------
export const vehiclesData: Vehicle[] = [
  {
    id: 1,
    make: "Honda",
    model: "Civic",
    year: 2020,
    type: "Sedan",
    status: "available",
    dailyRate: 4500,
    weeklyRate: 28000,
    monthlyRate: 100000,
    fuelType: "Hybrid",
    seats: 5,
    image: "/car.jpg",
    addedDate: "2024-01-15",
    licensePlate: "ABC-123",
    color: "Blue",
    mileage: 45000,
    transmission: "automatic",
    vin: "1HGCM82633A123456",
    features: ["GPS Navigation", "Bluetooth", "Backup Camera"],
    bodyType: "Sedan",
    ownershipType: "self",
    hasInsurance: true,
    insuranceProvider: "State Farm",
    insurancePolicyNumber: "POL123456",
    insuranceExpiry: "",
    registrationDate: "",
    video: undefined,
    booking: Booking[0] || null,
  },
  {
    id: 2,
    make: "Honda",
    model: "CR-V",
    year: 2021,
    type: "SUV",
    status: "booked",
    dailyRate: 6500,
    weeklyRate: 45500,
    monthlyRate: 182000,
    fuelType: "Gasoline",
    seats: 7,
    image: "/car.jpg",
    addedDate: "2024-02-10",
    licensePlate: "DEF-456",
    color: "White",
    mileage: 25000,
    transmission: "automatic",
    vin: "5J6RE4H41BL123456",
    features: ["GPS Navigation", "Sunroof", "Leather Seats"],
    bodyType: "SUV",
    ownershipType: "self",
    hasInsurance: true,
    insuranceProvider: "Geico",
    insurancePolicyNumber: "POL789012",
    insuranceExpiry: "",
    registrationDate: "",
    video: undefined,
    booking: Booking[0] || null,
  },
  {
    id: 3,
    make: "Ford",
    model: "Focus",
    year: 2019,
    type: "Hatchback",
    status: "available",
    dailyRate: 4000,
    weeklyRate: 25000,
    monthlyRate: 90000,
    fuelType: "Gasoline",
    seats: 5,
    image: "/car.jpg",
    addedDate: "2024-01-20",
    licensePlate: "GHI-789",
    color: "Red",
    mileage: 60000,
    transmission: "manual",
    vin: "1FADP3F2XEL123456",
    features: ["Bluetooth", "Keyless Entry"],
    bodyType: "Hatchback",
    ownershipType: "third-party",
    hasInsurance: false,
    ownerName: "John Smith",
    ownerContact: "+92 300 1234567",
    ownerCNIC: "12345-6789012-3",
    ownerAddress: "123 Main Street, Karachi",
    insuranceExpiry: "",
    registrationDate: "",
    video: undefined,
    booking: Booking[0] || null,
  },
  {
    id: 4,
    make: "Tesla",
    model: "Model 3",
    year: 2023,
    type: "Sedan",
    status: "available",
    dailyRate: 8500,
    weeklyRate: 53550,
    monthlyRate: 204000,
    fuelType: "Electric",
    seats: 5,
    image: "/car.jpg",
    addedDate: "2024-03-01",
    licensePlate: "JKL-012",
    color: "Black",
    mileage: 15000,
    transmission: "automatic",
    vin: "5YJ3E1EAXPF123456",
    features: ["GPS Navigation", "Sunroof", "Leather Seats", "Keyless Entry", "Parking Sensors"],
    bodyType: "Sedan",
    ownershipType: "self",
    hasInsurance: true,
    insuranceProvider: "Tesla Insurance",
    insurancePolicyNumber: "POL345678",
    insuranceExpiry: "",
    registrationDate: "",
    video: undefined,
    booking: Booking[0] || null,
  },
  {
    id: 5,
    make: "Chevrolet",
    model: "Suburban",
    year: 2022,
    type: "SUV",
    status: "maintenance",
    dailyRate: 9500,
    weeklyRate: 59850,
    monthlyRate: 228000,
    fuelType: "Gasoline",
    seats: 8,
    image: "/car.jpg",
    addedDate: "2024-02-28",
    licensePlate: "MNO-345",
    color: "Silver",
    mileage: 35000,
    transmission: "automatic",
    vin: "1GNSKAKC6MR123456",
    features: ["GPS Navigation", "Leather Seats", "All-Wheel Drive", "Sunroof"],
    bodyType: "SUV",
    ownershipType: "third-party",
    hasInsurance: true,
    insuranceProvider: "Progressive",
    insurancePolicyNumber: "POL901234",
    ownerName: "Ahmed Khan",
    ownerContact: "+92 301 9876543",
    ownerCNIC: "34567-8901234-5",
    ownerAddress: "456 Commercial Area, Lahore",
    insuranceExpiry: "",
    registrationDate: "",
    video: undefined,
    booking: Booking[0] || null,
    maintenanceRecords: [
      {
        id: 1,
        shopName: "AutoFix Garage",
        date: "2025-09-25",
        expectedEndDate: "2025-10-05",
        estimatedCost: 12000,
        status: "in-progress",
        issues: [
          { id: 1, description: "Brake pad replacement", estimatedCost: 5000, isCompleted: false },
          { id: 2, description: "Oil change", estimatedCost: 2000, isCompleted: false },
          { id: 3, description: "AC repair", estimatedCost: 5000, isCompleted: false },
        ],
      },
    ],
  },
  {
    id: 6,
    make: "Toyota",
    model: "Corolla",
    year: 2018,
    type: "Sedan",
    status: "booked",
    dailyRate: 3800,
    weeklyRate: 24000,
    monthlyRate: 85000,
    fuelType: "Gasoline",
    seats: 5,
    image: "/car.jpg",
    addedDate: "2024-01-05",
    licensePlate: "PQR-678",
    color: "Gray",
    mileage: 75000,
    transmission: "manual",
    vin: "2T1BURHE5JC123456",
    features: ["Air Conditioning", "Bluetooth"],
    bodyType: "Sedan",
    ownershipType: "self",
    hasInsurance: false,
    insuranceExpiry: "",
    registrationDate: "",
    video: undefined,
    booking: Booking[0] || null,
  },
];
