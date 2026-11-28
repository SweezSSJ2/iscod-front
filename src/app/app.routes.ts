import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'offices',
    title: 'Espaces de coworking',
    loadComponent: () =>
      import('./components/office-list/office-list').then(m => m.OfficeList)
  },
  {
    path: 'offices/:officeId/workspaces',
    title: 'Zones de travail',
    loadComponent: () =>
      import('./components/workspace-list/workspace-list').then(m => m.WorkspaceList)
  },
    {
    path: 'workspaces/:workspaceId/computers',
    title: 'Postes de travail',
    loadComponent: () =>
      import('./components/computer-list/computer-list').then(m => m.ComputerList)
  },
  { path: '', redirectTo: 'offices', pathMatch: 'full' },
  { path: '**', redirectTo: 'offices' }
];