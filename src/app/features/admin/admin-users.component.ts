import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 bg-white rounded-lg shadow">
      <h1 class="text-3xl font-bold mb-4">Admin Users</h1>
      <p class="text-gray-600">Gestion des utilisateurs et des rôles.</p>
    </div>
  `
})
export class AdminUsersComponent {}
