import { isDevMode } from '@angular/core';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'ui',
    canMatch: [() => isDevMode()],
    loadComponent: () => import('./features/ui-showcase/ui-showcase').then((m) => m.UiShowcase),
  },
];
