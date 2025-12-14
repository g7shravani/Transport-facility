import { Component } from '@angular/core';
import { RideService } from '../ride.service';
import { Ride } from '../model/ride.model';

@Component({
  selector: 'app-pick-ride',
  templateUrl: './pick-ride.component.html',
  styleUrls: ['./pick-ride.component.css']
})
export class PickRideComponent {

  rides: Ride[] = [];
  vehicleFilter = '';
  desiredTime = '';
  message = '';

  constructor(private rideService: RideService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.rides = this.rideService.getRides(this.vehicleFilter, this.desiredTime);
  }

  book(id: number) {
    const emp = prompt("Enter your Employee ID:");
    if (!emp) return;

    const err = this.rideService.bookRide(id, emp);

    err ? alert(err) : alert('Ride booked successfully!');
    this.load();
  }

}
