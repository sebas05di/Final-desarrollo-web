import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./modules/auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./modules/auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./modules/auth/register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'resenas',
    canActivate: [AuthGuard],
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./modules/resenas/lista-resenas/lista-resenas.component').then(
            (m) => m.ListaResenasComponent,
          ),
      },
      {
        path: 'mis-resenas',
        loadComponent: () =>
          import('./modules/resenas/mis-resenas/mis-resenas.component').then(
            (m) => m.MisResenasComponent,
          ),
      },
      {
        path: 'nueva',
        loadComponent: () =>
          import('./modules/resenas/form-resena/form-resena.component').then(
            (m) => m.FormResenaComponent,
          ),
      },
      {
        path: 'editar/:id',
        loadComponent: () =>
          import('./modules/resenas/form-resena/form-resena.component').then(
            (m) => m.FormResenaComponent,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
