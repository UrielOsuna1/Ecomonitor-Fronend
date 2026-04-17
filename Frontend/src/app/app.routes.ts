import { Routes, Router } from '@angular/router';
import { inject } from '@angular/core';

// COMPONENTES
import { DashboardComponent } from './features/dashboard/dashboard';
import { AlertasComponent } from './features/alertas/alertas';
import { GruposComponent } from './features/grupos/grupos';
import { RegisterComponent } from './features/register/register';
import { SensorListComponent } from './features/sensors/sensor-list/sensor-list';
import { LoginComponent } from './features/auth/login/login';
import { EntradaManualComponent } from './features/entrada-manual/entrada-manual';
import { ClimaComparativoComponent } from './features/clima-comparativo/clima-comparativo';
import { AdminUsersComponent } from './features/admin/admin-users/admin-users';
import { AdminLogsComponent } from './features/admin/admin-logs/admin-logs';

// GUARDS
import { authGuard } from './core/guards/auth-guard';
import { AuthService } from './core/services/auth';


// ================= ADMIN GUARD MEJORADO =================
const adminGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const role = auth.getRol?.();

  if (role === 'admin') {
    return true;
  }

  return router.parseUrl('/dashboard');
};


// ================= ROUTES =================
export const routes: Routes = [

  // AUTH
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },

  // DASHBOARD PROTEGIDO
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard],

    children: [
      { path: 'alertas', component: AlertasComponent },
      { path: 'grupos', component: GruposComponent },
      { path: 'devices', component: SensorListComponent },
      { path: 'entrada-manual', component: EntradaManualComponent },
      { path: 'clima-comparativo', component: ClimaComparativoComponent },

      // ADMIN
      {
        path: 'admin-users',
        component: AdminUsersComponent,
        canActivate: [adminGuard]
      },
      {
        path: 'admin-logs',
        component: AdminLogsComponent,
        canActivate: [adminGuard]
      },

      // DEFAULT DASHBOARD
      { path: '', redirectTo: 'devices', pathMatch: 'full' }
    ]
  },

  // DEFAULTS
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];