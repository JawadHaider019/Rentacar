// data/driverData.ts

export interface Driver {
  id: string;
  name: string;
  phone: string;
  licenseNumber: string;
  dailyRate: number;
  weeklyRate?: number;
  monthlyRate?: number;
  experienceYears: number;
  status: "available" | "assigned" | "on-leave";
  photo?: string;
}

// Sample dataset
export const driversData: Driver[] = [
  {
    id: "driver1",
    name: "Ali Khan",
    phone: "+92 300 1111111",
    licenseNumber: "L123456",
    dailyRate: 2000,
    weeklyRate: 12000,
    monthlyRate: 45000,
    experienceYears: 5,
    status: "available",
    photo: "/drivers/ali.jpg",
  },
  {
    id: "driver2",
    name: "Salar Ahmed",
    phone: "+92 300 2222222",
    licenseNumber: "L234567",
    dailyRate: 2500,
    weeklyRate: 15000,
    monthlyRate: 55000,
    experienceYears: 7,
    status: "available",
    photo: "/drivers/sara.jpg",
  },
  {
    id: "driver3",
    name: "John Doe",
    phone: "+92 300 3333333",
    licenseNumber: "L345678",
    dailyRate: 1800,
    weeklyRate: 11000,
    monthlyRate: 40000,
    experienceYears: 3,
    status: "on-leave",
    photo: "/drivers/john.jpg",
  },
];
