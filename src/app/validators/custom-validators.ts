import { AbstractControl, ValidationErrors, ValidatorFn, FormGroup } from '@angular/forms';

export function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value || '';

    const errors: ValidationErrors = {};
    let isValid = true;

    // Vérifier les conditions
    if (!/[A-Z]/.test(value)) {
      errors['uppercase'] = 'Au moins une majuscule requise';
      isValid = false;
    }

    if (!/[a-z]/.test(value)) {
      errors['lowercase'] = 'Au moins une minuscule requise';
      isValid = false;
    }

    if (!/[0-9]/.test(value)) {
      errors['digit'] = 'Au moins un chiffre requis';
      isValid = false;
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(value)) {
      errors['specialChar'] = 'Au moins un caractère spécial requis';
      isValid = false;
    }

    if (value.length < 8) {
      errors['minLength'] = 'Minimum 8 caractères requis';
      isValid = false;
    }

    return isValid ? null : { passwordStrength: errors };
  };
}

export function matchPasswordValidator(passwordControlName: string, confirmPasswordControlName: string): ValidatorFn {
  return (formGroup: AbstractControl): ValidationErrors | null => {
    const group = formGroup as FormGroup;
    const passwordControl = group.get(passwordControlName);
    const confirmPasswordControl = group.get(confirmPasswordControlName);

    if (!passwordControl || !confirmPasswordControl) {
      return null;
    }

    const password = passwordControl.value;
    const confirmPassword = confirmPasswordControl.value;

    if (password !== confirmPassword) {
      confirmPasswordControl.setErrors({
        ...confirmPasswordControl.errors,
        mismatch: 'Les mots de passe ne correspondent pas'
      });
      return { mismatch: true };
    } else {
      // Si les mots de passe correspondent, supprimer l'erreur mismatch
      if (confirmPasswordControl.errors) {
        const { mismatch, ...otherErrors } = confirmPasswordControl.errors;
        confirmPasswordControl.setErrors(Object.keys(otherErrors).length ? otherErrors : null);
      }
      return null;
    }
  };
}
