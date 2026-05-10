import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard.component';
import { AdminProjectsComponent } from './admin-projects.component';
import { AdminUsersComponent } from './admin-users.component';

export const ADMIN_ROUTES: Routes = [
  { path: '', component: AdminDashboardComponent },
  { path: 'projects', component: AdminProjectsComponent },
  { path: 'users', component: AdminUsersComponent }
];
