import { inject } from '@angular/core';
import { Routes, CanActivateFn, Router } from '@angular/router';
import { TripList } from './trip-list/trip-list';
import { AddTrip } from './add-trip/add-trip';
import { EditTrip } from './edit-trip/edit-trip';
import { Login } from './login/login';
import { Authentication } from './services/authentication';

const authGuard: CanActivateFn = () => {
  const authentication = inject(Authentication);
  const router = inject(Router);

  return authentication.isLoggedIn()
    ? true
    : router.createUrlTree(['/login']);
};

export const routes: Routes = [
  { path: '', component: TripList },
  { path: 'login', component: Login },
  { path: 'add-trip', component: AddTrip, canActivate: [authGuard] },
  { path: 'edit-trip/:code', component: EditTrip, canActivate: [authGuard] }
];