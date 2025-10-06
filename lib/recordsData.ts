// ---------------- RENTALS ----------------
export interface RentalRecord {
  rentalId: string;
  clientId: string;        // renter (not owner)
  vehicleId: string;       // which car
  startDate: string;
  endDate: string;
  totalDays: number;
  dailyRate: number;
  totalAmount: number;
  paymentStatus: "paid" | "unpaid" | "pending";
  pickupLocation: string;
  dropoffLocation: string;
  startMileage: number;
  endMileage: number;
  notes?: string;
}

// ---------------- VEHICLES ----------------
export interface VehicleRecord {
  id: string;
  carType: "own" | "thirdParty";   // distinguishes ownership
  name: string;
  brand: string;
  model: string;
  year: number;
  plateNumber: string;
  color: string;
  fuelType: "Petrol" | "Diesel" | "Hybrid" | "Electric";
  transmission: "Manual" | "Automatic";
  ownerId?: string;          // refers to OwnerRecord.id if thirdParty
  purchaseDate?: string;     // only for self-owned
  insuranceExpiry: string;
  status: "available" | "booked" | "maintenance";
  rentalHistory: RentalRecord[];
}

// ---------------- CLIENTS (RENTERS) ----------------
export interface ClientRecord {
  id: string;
  name: string;
  phone: string;
  email?: string;
  cnic?: string;
  address?: string;
  driversLicense?: string;
  rentals: RentalRecord[];
}

// ---------------- OWNERS ----------------
export interface OwnerRecord {
  id: string;
  name: string;
  phone: string;
  email?: string;
  cnic?: string;
  address?: string;
  driversLicense?: string;
  carsOwned: VehicleRecord[];
}

// ---------------- DUMMY DATA ----------------
export const rentals: RentalRecord[] = [
  {
    rentalId: "r1",
    clientId: "c1",
    vehicleId: "v1",
    startDate: "2023-06-01",
    endDate: "2023-06-05",
    totalDays: 4,
    dailyRate: 50,
    totalAmount: 200,
    paymentStatus: "paid",
    pickupLocation: "Karachi Airport",
    dropoffLocation: "Karachi Saddar",
    startMileage: 15000,
    endMileage: 15200,
    notes: "Client returned car in excellent condition",
  },
  {
    rentalId: "r2",
    clientId: "c2",
    vehicleId: "v1",
    startDate: "2023-07-10",
    endDate: "2023-07-12",
    totalDays: 2,
    dailyRate: 50,
    totalAmount: 100,
    paymentStatus: "unpaid",
    pickupLocation: "Lahore Cantt",
    dropoffLocation: "Lahore Gulberg",
    startMileage: 15200,
    endMileage: 15300,
    notes: "Late return by 2 hours",
  },
  {
    rentalId: "r3",
    clientId: "c1",
    vehicleId: "v2",
    startDate: "2023-08-01",
    endDate: "2023-08-04",
    totalDays: 3,
    dailyRate: 60,
    totalAmount: 180,
    paymentStatus: "pending",
    pickupLocation: "Islamabad Airport",
    dropoffLocation: "Islamabad F-10",
    startMileage: 20000,
    endMileage: 20200,
    notes: "Fuel tank not full on return",
  },
];

// ---------------- VEHICLES ----------------
export const vehiclesData: VehicleRecord[] = [
  {
    id: "v1",
    carType: "own",
    name: "Honda Civic",
    brand: "Honda",
    model: "Civic",
    year: 2020,
    plateNumber: "ABC-123",
    color: "White",
    fuelType: "Petrol",
    transmission: "Automatic",
    purchaseDate: "2020-01-10",
    insuranceExpiry: "2024-12-31",
    status: "available",
    rentalHistory: rentals.filter(r => r.vehicleId === "v1"),
  },
  {
    id: "v2",
    carType: "thirdParty",
    name: "Toyota Corolla",
    brand: "Toyota",
    model: "Corolla",
    year: 2019,
    plateNumber: "XYZ-987",
    color: "Silver",
    fuelType: "Petrol",
    transmission: "Manual",
    ownerId: "o1", // owned by Ali Khan
    insuranceExpiry: "2024-08-15",
    status: "booked",
    rentalHistory: rentals.filter(r => r.vehicleId === "v2"),
  },
];

// ---------------- CLIENTS ----------------
export const clientsData: ClientRecord[] = [
  {
    id: "c1",
    name: "John Doe",
    phone: "123-456-7890",
    email: "john@example.com",
    cnic: "42101-1234567-1",
    address: "123 Street, Karachi",
    driversLicense: "DL-12345",
    rentals: rentals.filter(r => r.clientId === "c1"),
  },
  {
    id: "c2",
    name: "Jane Smith",
    phone: "987-654-3210",
    email: "jane@example.com",
    cnic: "35201-7654321-0",
    address: "456 Avenue, Lahore",
    driversLicense: "DL-54321",
    rentals: rentals.filter(r => r.clientId === "c2"),
  },
];

// ---------------- OWNERS ----------------
export const ownersData: OwnerRecord[] = [
  {
    id: "o1",
    name: "Ali Khan",
    phone: "333-222-1111",
    email: "ali@example.com",
    cnic: "61101-1122334-5",
    address: "789 Boulevard, Islamabad",
    driversLicense: "DL-67890",
    carsOwned: vehiclesData.filter(v => v.ownerId === "o1"),
  },
];
