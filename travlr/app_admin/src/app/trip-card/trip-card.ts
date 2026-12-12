
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Trip } from '../models/trips';
import { Authentication } from '../services/authentication';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-trip-card',
  imports: [CommonModule, RouterLink],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {
  @Input() trip!: Trip;
  @Output() tripDeleted = new EventEmitter<string>();

  constructor(
    private authentication: Authentication,
    private tripData: TripData
  ) {}

  isLoggedIn(): boolean {
    return this.authentication.isLoggedIn();
  }

  deleteTrip(): void {
    if (!confirm(`Are you sure you want to delete ${this.trip.name}?`)) {
      return;
    }

    this.tripData.deleteTrip(this.trip.code).subscribe({
      next: () => {
        this.tripDeleted.emit(this.trip.code);
      },
      error: (err) => {
        console.error('Error deleting trip:', err);
        alert('Unable to delete trip.');
      }
    });
  }
}
