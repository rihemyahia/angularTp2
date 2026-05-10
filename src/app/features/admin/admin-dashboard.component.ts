import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 bg-white rounded-lg shadow">
      <h1 class="text-3xl font-bold mb-4">Admin Dashboard</h1>
      <p class="text-gray-600">Bienvenue dans le tableau de bord administrateur.</p>
    </div>
  `
})
export class AdminDashboardComponent {}
