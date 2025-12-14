export interface Ride {
    id: number;
    employeeId: string;       // Owner
    vehicleType: 'Bike' | 'Car';
    vehicleNo: string;
    vacantSeats: number;
    time: string;             // HH:mm
    pickupPoint: string;
    destination: string;
    date: string;             // YYYY-MM-DD (current day)
    bookedEmployees: string[]; // list of employeeIds who booked
  }
  