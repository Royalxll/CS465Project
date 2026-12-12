import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trips';

@Component({
  selector: 'app-trip-list',
  imports: [CommonModule, TripCard],
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.css'
})
export class TripList implements OnInit {

  trips: Trip[] = [];

  constructor(private tripData: TripData) {}

  ngOnInit(): void {
    this.tripData.getTrips().subscribe({
      next: (data) => {
        this.trips = data;
        console.log('Trips retrieved:', data);
      },
      error: (error) => {
        console.error('Error retrieving trips:', error);
      }
    });
  }

onTripDeleted(code: string): void {
    this.trips = this.trips.filter(trip => trip.code !== code);
  }  
}