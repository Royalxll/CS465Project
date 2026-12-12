import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  credentials = {
    email: '',
    password: ''
  };

  message = '';

  constructor(
    private authentication: Authentication,
    private router: Router
  ) {}

  public onSubmit(): void {
    this.message = '';

    if (!this.credentials.email || !this.credentials.password) {
      this.message = 'All fields are required.';
      return;
    }

    this.authentication.login(this.credentials).subscribe({
      next: () => {
        this.router.navigateByUrl('/');
      },
      error: (err) => {
        this.message = err.error?.message || 'Login failed.';
      }
    });
  }
}