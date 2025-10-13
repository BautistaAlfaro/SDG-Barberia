import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { LoginComponent } from './components/login/login.component.js';
import { RegisterComponent } from './components/register/register.component.js';
import { CalendarComponent } from './components/calendar/calendar.component.js';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component.js';
import { BarberDashboardComponent } from './components/barber-dashboard/barber-dashboard.component.js';
import { ClientDashboardComponent } from './components/client-dashboard/client-dashboard.component.js';
import { AuthGuard } from './core/guards/auth.guard.js';
import { AdminGuard } from './core/guards/admin.guard.js';
import { BarberGuard } from './core/guards/barber.guard.js';
export const routes: Routes = [

// Página principal
  {
    path: "",
    component: HomeComponent,
  },

// Login page
  {
    path: "login",
    component: LoginComponent,
  },
 // Register page
  {
    path: "register",
    component: RegisterComponent,
    
  },
  
  {
    path: "reservar",
    component: CalendarComponent,
    canActivate: [AuthGuard],
  },

  {
    path: "admin",
    component: AdminDashboardComponent,
    canActivate: [AdminGuard],
  },

  {
    path: "barbero",
    component: BarberDashboardComponent,
    canActivate: [BarberGuard],
  },

  {
    path: "cliente",
    component: ClientDashboardComponent,
    canActivate: [AuthGuard],
  },


  {
    path: "**",
    redirectTo: "",
  },
];
