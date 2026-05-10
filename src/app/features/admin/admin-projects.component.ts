import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 bg-white rounded-lg shadow">
      <h1 class="text-3xl font-bold mb-4">Admin Projects</h1>
      <p class="text-gray-600">Gestion des projets et des accès administratifs.</p>
    </div>
  `
})
export class AdminProjectsComponent {}
