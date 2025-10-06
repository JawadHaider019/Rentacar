export interface Issue {
  id: number;
  description: string;
  date: string;
  estimatedCost: number;
  actualCost?: number;
  status: "pending" | "in-progress" | "completed";
}

export interface MaintenanceRecord {
  id: number;
  vehicleId: number; 
  shopName: string;
  date: string;               
  expectedEndDate: string;    
  endDate?: string;           
  estimatedCost: number;
  actualCost?: number;
  status: "in-progress" | "completed"; 
  issues: Issue[];
  billImage?: string;        
}

export const maintenanceRecords: MaintenanceRecord[] = [
  {
    id: 1,
    vehicleId: 5, // Chevrolet Suburban
    shopName: "AutoFix Garage",
    date: "2025-09-25",
    expectedEndDate: "2025-10-05",
    estimatedCost: 12000,
    status: "in-progress",
    issues: [
      { 
        id: 1, 
        description: "Brake pad replacement", 
        date: "2025-09-25", 
        estimatedCost: 5000, 
        status: "pending" 
      },
      { 
        id: 2, 
        description: "Oil change", 
        date: "2025-09-25", 
        estimatedCost: 2000, 
        status: "pending" 
      },
      { 
        id: 3, 
        description: "AC repair", 
        date: "2025-09-25", 
        estimatedCost: 5000, 
        status: "in-progress" 
      },
    ],
  },
  {
    id: 2,
    vehicleId: 5, // Chevrolet Suburban
    shopName: "Speedy Motors",
    date: "2025-08-01",
    expectedEndDate: "2025-08-05",
    endDate: "2025-08-04", // ✅ Actual end date
    estimatedCost: 8000,
    actualCost: 7500,
    status: "completed",
    issues: [
      { 
        id: 1, 
        description: "Clutch replacement", 
        date: "2025-08-01", 
        estimatedCost: 5000, 
        actualCost: 4800, 
        status: "completed" 
      },
      { 
        id: 2, 
        description: "Engine tuning", 
        date: "2025-08-01", 
        estimatedCost: 3000, 
        actualCost: 2700, 
        status: "completed" 
      },
    ],
    billImage: "/bills/bill-august.png",
  },
  {
    id: 3,
    vehicleId: 3, // Ford Focus
    shopName: "City Car Care",
    date: "2025-06-15",
    expectedEndDate: "2025-06-18",
    endDate: "2025-06-19", // ✅ Actual end date
    estimatedCost: 4000,
    actualCost: 4200,
    status: "completed",
    issues: [
      { 
        id: 1, 
        description: "Battery replacement", 
        date: "2025-06-15", 
        estimatedCost: 4000, 
        actualCost: 4200, 
        status: "completed" 
      },
    ],
    billImage: "/bills/bill-june.png",
  },
];
