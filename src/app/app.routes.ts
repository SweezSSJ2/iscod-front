import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './services/auth-guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'login',
    title: 'Connexion',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'offices',
    title: 'Espaces de coworking',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/office-list/office-list').then(m => m.OfficeList)
  },
  {
    path: 'offices/:officeId/workspaces',
    title: 'Zones de travail',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/workspace-list/workspace-list').then(m => m.WorkspaceList)
  },
  {
    path: 'workspaces/:workspaceId/computers',
    title: 'Postes de travail',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/computer-list/computer-list').then(m => m.ComputerList)
  },
  {
    path: 'computers/:computerId/booking',
    title: 'Réserver un poste',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/booking-form/booking-form').then(m => m.BookingForm)
  },
  { path: '**', redirectTo: 'login' }
];