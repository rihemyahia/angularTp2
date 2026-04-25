// status-badge.component.ts (CORRIGÉ)
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-status-badge',
  standalone: true,  // AJOUTER standalone
  imports: [CommonModule],  // CORRIGER imports
  template: `
    <span [ngClass]="getBadgeClass()" class="px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider">
      {{ status }}
    </span>
  `
})
export class StatusBadge {  // Garder le nom StatusBadge pour correspondre à l'import
  @Input() status: string = '';

  getBadgeClass() {
    switch (this.status) {
      case 'En attente':
        return 'bg-yellow-200 text-yellow-800';  // Changé pour mieux correspondre
      case 'En cours':
        return 'bg-blue-200 text-blue-800';
      case 'Terminé':
        return 'bg-green-200 text-green-800';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  }
}
