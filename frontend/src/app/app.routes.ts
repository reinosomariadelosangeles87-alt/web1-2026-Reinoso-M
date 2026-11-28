import { Routes } from '@angular/router';
import { authGuard } from './core/auth-guard';     // <-- 1. Agrega esta
import { roleGuard } from './core/role-guard';     // <-- 2. Agrega esta

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./pages/login/login').then((m) => m.Login) },
  { path: 'register', loadComponent: () => import('./pages/register/register').then((m) => m.Register) },
  
  // --- Modifica la ruta de tickets ---
  {
    path: 'tickets',
    canActivate: [authGuard], // <-- 3. Agrega esta línea
    loadComponent: () => import('./pages/tickets/tickets').then((m) => m.Tickets),
  },
  
  // --- Modifica la ruta de usuarios ---
  {
    path: 'users',
    canActivate: [roleGuard('admin')], // <-- 4. Agrega esta línea
    loadComponent: () => import('./pages/users/users').then((m) => m.Users),
  },
  
  // --- Deja estas dos iguales ---
  { path: '', pathMatch: 'full', redirectTo: 'tickets' },
  { path: '**', redirectTo: 'tickets' },
];