import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminDashboardComponent } from './admin-dashboard.component';
import { AdminProjectsComponent } from './admin-projects.component';
import { AdminUsersComponent } from './admin-users.component';

@NgModule({
  imports: [
    CommonModule,
    AdminDashboardComponent,
    AdminProjectsComponent,
    AdminUsersComponent
  ]
})
export class AdminModule {}
