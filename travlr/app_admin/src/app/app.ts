import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { Authentication } from './services/authentication';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Travlr Getaways Admin';

  constructor(
    public authentication: Authentication,
    private router: Router
  ) {}

  isLoggedIn(): boolean {
    return this.authentication.isLoggedIn();
  }

  logout(): void {
    this.authentication.logout();
    this.router.navigate(['/login']);
  }
}