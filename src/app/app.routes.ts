import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard'; // puedes dejarlo importado si quieres, pero no usarlo

export const appRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },

  // pública
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard-page.component')
        .then(m => m.DashboardPageComponent)
  },

  // protegidas
  {
    path: '',
    canActivate: [authGuard],
    children: [
      {
        path: 'todos',
        loadComponent: () =>
          import('./features/todos/todos-page.component')
            .then(m => m.TodosPageComponent)
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/settings/settings-page.component')
            .then(m => m.SettingsPageComponent)
      }
    ]
  },

  { path: '**', redirectTo: 'dashboard' }
];