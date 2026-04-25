// user-form.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css']
})
export class UserFormComponent {
  userForm: FormGroup;

  // 1. Injecter FormBuilder
  constructor(private fb: FormBuilder) {
    // 2. & 4. Créer formulaire avec nom, prenom, email, age (18-100), ville
    this.userForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      prenom: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      age: ['', [Validators.required, Validators.min(18), Validators.max(100)]],
      ville: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  // Getters
  get nom() { return this.userForm.get('nom'); }
  get prenom() { return this.userForm.get('prenom'); }
  get email() { return this.userForm.get('email'); }
  get age() { return this.userForm.get('age'); }
  get ville() { return this.userForm.get('ville'); }

  // markFormGroupTouched
  markFormGroupTouched() {
    Object.keys(this.userForm.controls).forEach(key => {
      this.userForm.get(key)?.markAsTouched();
    });
  }

  // resetForm
  resetForm() {
    this.userForm.reset();
  }

  onSubmit() {
    if (this.userForm.valid) {
      console.log('Utilisateur créé:', this.userForm.value);
      alert('Utilisateur créé avec succès !');
      this.resetForm();
    } else {
      this.markFormGroupTouched();
      alert('Corrigez les erreurs');
    }
  }
}
