// validation.service.ts
import { Injectable } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ValidationService {

  // Méthode principale qui retourne le message d'erreur
  getErrorMessage(control: AbstractControl | null): string {
    if (!control || !control.errors || !control.touched) {
      return '';
    }

    const errors = control.errors;

    // Parcourir les erreurs dans l'ordre de priorité
    if (errors['required']) {
      return 'Ce champ est requis';
    }
    if (errors['email']) {
      return 'Veuillez entrer une adresse email valide (ex: nom@domaine.com)';
    }
    if (errors['minlength']) {
      return `Minimum ${errors['minlength'].requiredLength} caractères (actuel: ${errors['minlength'].actualLength})`;
    }
    if (errors['maxlength']) {
      return `Maximum ${errors['maxlength'].requiredLength} caractères (actuel: ${errors['maxlength'].actualLength})`;
    }
    if (errors['min']) {
      return `La valeur minimale est ${errors['min'].min} (actuel: ${errors['min'].actual})`;
    }
    if (errors['max']) {
      return `La valeur maximale est ${errors['max'].max} (actuel: ${errors['max'].actual})`;
    }
    if (errors['pattern']) {
      return 'Format invalide';
    }

    // Erreurs personnalisées
    if (errors['passwordStrength']) {
      const strengthErrors = errors['passwordStrength'];
      if (strengthErrors['minLength']) return 'Minimum 8 caractères';
      if (strengthErrors['uppercase']) return 'Au moins une majuscule requise';
      if (strengthErrors['lowercase']) return 'Au moins une minuscule requise';
      if (strengthErrors['digit']) return 'Au moins un chiffre requis';
      if (strengthErrors['specialChar']) return 'Au moins un caractère spécial (!@#$%^&*)';
    }

    if (errors['mismatch']) {
      return 'Les mots de passe ne correspondent pas';
    }

    if (errors['emailExists']) {
      return errors['emailExists'].message || 'Cet email est déjà utilisé';
    }

    return 'Champ invalide';
  }

  // Vérifie si un contrôle a une erreur spécifique ET est touché
  hasError(control: AbstractControl | null, errorType: string): boolean {
    if (!control || !control.errors || !control.touched) {
      return false;
    }
    return control.errors[errorType] !== undefined;
  }

  // Version pour les erreurs imbriquées (ex: passwordStrength.uppercase)
  hasNestedError(control: AbstractControl | null, parentError: string, childError: string): boolean {
    if (!control || !control.errors || !control.touched) {
      return false;
    }
    const error = control.errors[parentError];
    if (error && typeof error === 'object') {
      return error[childError] !== undefined;
    }
    return false;
  }
}
