import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trips';

@Component({
  selector: 'app-add-trip',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip {

  trip: Trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  constructor(private tripData: TripData) {}

  onSubmit(): void {
    this.tripData.addTrip(this.trip).subscribe({
      next: (response) => {
        console.log('Trip added:', response);
        alert('Trip added successfully!');
      },
      error: (error) => {
        console.error('Error adding trip:', error);
        alert('Unable to add trip.');
      }
    });
  }
}