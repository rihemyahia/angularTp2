import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'friendlyDate',
  standalone: true
})
export class FriendlyDatePipe implements PipeTransform {

  transform(value: Date | string | number): string {
    if (!value) return '';

    const date = new Date(value);
    const today = new Date();

    const inputDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const currentDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    const diffTime = currentDate.getTime() - inputDate.getTime();
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Aujourd\'hui';
    if (diffDays === 1) return 'Hier';
    if (diffDays > 1 && diffDays <= 30) return `Il y a ${diffDays} jours`;
    if (diffDays === -1) return 'Demain';
    if (diffDays < 0) return `Dans ${Math.abs(diffDays)} jours`;

    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }
}
