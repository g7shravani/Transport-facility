import { Component } from '@angular/core';
import { RideService } from '../ride.service';

@Component({
  selector: 'app-add-ride',
  templateUrl: './add-ride.component.html',
  styleUrls: ['./add-ride.component.css']
})

export class AddRideComponent {
  message = '';
  today =  new Date();

  form: any = {
    employeeId: '',
    vehicleType: 'Car',
    vehicleNo: '',
    vacantSeats: 1,
    time: '',
    pickupPoint: '',
    destination: ''
  };

  constructor(private rideService: RideService) { }

  addRide() {
    if (!this.form.employeeId || !this.form.vehicleNo || !this.form.time || !this.form.pickupPoint || !this.form.destination) {
      alert( 'Please fill all required fields');
      return;
    }
    if (this.form.vacantSeats <= 0) {
      alert( 'Vacant seats must be >= 1');
      return;
    }

    this.rideService.addRide(this.form);
    this.form = {
      employeeId: '',
      vehicleType: 'Car',
      vehicleNo: '',
      vacantSeats: 1,
      time: '',
      pickupPoint: '',
      destination: ''
    };
    
  }
}
