// BookingData.ts

export interface BookingData {
  id?:number;
  vehicleId: number;
  fullName: string;
  email: string;
  phone: string;
  cnicNumber: string;
  currentMeterReading: number;
  vehicleConditionPhotos: File[];
  vehicleConditionVideo: File | null;
  vehicleDefects: any[];
  driverType: "self-drive" | "ourDriver";
  driverId: string;
  startDateTime: string;
  endDateTime: string;
  rentalType: string;
  destinationLocation: string;
  paymentMethod: string;
  notes: string;
  totalPrice: number;
  discount: number;
  additionalCharges: number;
  hasGuarantor: boolean;
  guarantorName: string;
  guarantorPhone: string;
  guarantorCNIC: string;
  guarantorDetails: string;
  guarantorCNICFront: File | null;
  guarantorCNICBack: File | null;
  vehicleScratches: string;
  cnicFront: File | null;
  cnicBack: File | null;
  assignedDriver: string;
  meterReadingImage: File | null;
  // add other fields if needed
}


export const Booking: BookingData[] = [

  {
    id:1,
    fullName: "John Doe",
    email: "john@example.com",
    phone: "123456789",
    cnicNumber: "12345-6789012-3",
    currentMeterReading: 1000,
    vehicleConditionPhotos: [],
    driverType: "self-drive",
    vehicleId: 2,
    destinationLocation: "Karachi",
    paymentMethod: "Cash",
    notes: "",
    startDateTime: "2025-09-30T10:00",
    endDateTime: "2025-09-30T18:00",
    rentalType: "daily",
    vehicleDefects: [],
    cnicFront: null,
    cnicBack: null,
    vehicleConditionVideo: null,
    assignedDriver: "",
    driverId: "",
    vehicleScratches: "",
    hasGuarantor: false,
    guarantorName: "",
    guarantorCNIC: "",
    guarantorDetails: "",
    guarantorPhone: "",
    guarantorCNICFront: null,
    guarantorCNICBack: null,
    meterReadingImage: null,
    discount: 0,
    additionalCharges: 0,
    totalPrice: 0,
  },
 {
    id:2,
    fullName: "Jane Smith",
    email: "jane@example.com",
    phone: "987654321",
    cnicNumber: "98765-4321098-7",
    currentMeterReading: 2500,
    vehicleConditionPhotos: [],
    driverType: "ourDriver",
    vehicleId: 6, // Another vehicle ID
    destinationLocation: "Lahore",
    paymentMethod: "Card",
    notes: "Long trip booking",
    startDateTime: "2025-10-01T09:00",
    endDateTime: "2025-10-05T17:00",
    rentalType: "daily",
    vehicleDefects: [],
    cnicFront: null,
    cnicBack: null,
    vehicleConditionVideo: null,
    assignedDriver: "driver-1",
    driverId: "1",
    vehicleScratches: "",
    hasGuarantor: true,
    guarantorName: "Mike Johnson",
    guarantorCNIC: "11223-3445566-7",
    guarantorDetails: "Brother",
    guarantorPhone: "333444555",
    guarantorCNICFront: null,
    guarantorCNICBack: null,
    meterReadingImage: null,
    discount: 500,
    additionalCharges: 200,
    totalPrice: 7500,
  },
];
