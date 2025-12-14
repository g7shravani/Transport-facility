import { Injectable } from '@angular/core';
import { Ride } from './model/ride.model';

@Injectable({ providedIn: 'root' })
export class RideService {

  private rides: Ride[] = [];
  private idCounter = 1;

  private today(): string {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  addRide(ride: Omit<Ride, 'id' | 'date' | 'bookedEmployees'>) {
    const today = this.today();

    const newRide: Ride = {
      id: this.idCounter++,
      date: today,
      bookedEmployees: [],
      ...ride
    };
    if(this.rides.some((ride)=>ride.employeeId === newRide.employeeId)){
      alert("Employee Id exists");
    }else{
      this.rides.push(newRide);
      alert('Ride added successfully!');
    }

  }

  getRides(vehicleType?: string, desiredTime?: string): Ride[] {
    const today = this.today();

    return this.rides
      .filter(r => r.date === today && r.vacantSeats > 0)
      .filter(r => (vehicleType ? r.vehicleType === vehicleType : true))
      .filter(r => {
        if (!desiredTime) return true;
        return this.isTimeWithinRange(r.time, desiredTime);
      })
      .sort((a,b) => a.time.localeCompare(b.time));
  }

  private isTimeWithinRange(rideTime: string, desiredTime: string): boolean {
    function toMinutes(t: string) {
      const [hh, mm] = t.split(':').map(x => parseInt(x, 10));
      return hh * 60 + mm;
    }
    const r = toMinutes(rideTime);
    const d = toMinutes(desiredTime);
    const diff = Math.abs(r - d);
    return diff <= 60; 
  }

  bookRide(rideId: number, employeeId: string): string | null {
    const ride = this.rides.find(r => r.id === rideId);
    if (!ride) return 'Ride not found';

    if (ride.employeeId === employeeId) {
      return 'You cannot book your own ride';
    }

    if (ride.bookedEmployees.includes(employeeId)) {
      return 'You have already booked this ride';
    }

    if (ride.vacantSeats <= 0) {
      return 'No vacant seats available';
    }

    ride.vacantSeats -= 1;
    ride.bookedEmployees.push(employeeId);

    return null;
  }
}
