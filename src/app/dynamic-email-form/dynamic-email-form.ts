// dynamic-email-form.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-dynamic-email-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dynamic-email-form.html',
  styleUrls: ['./dynamic-email-form.css']
})
export class DynamicEmailFormComponent {
  emailForm: FormGroup;

  constructor(private fb: FormBuilder) {
    // 1. Créer un FormArray dans un FormGroup avec FormBuilder
    this.emailForm = this.fb.group({
      emails: this.fb.array([])  // FormArray vide au départ
    });
  }

  // 3. Getter qui retourne le FormArray avec as FormArray
  get emails(): FormArray {
    return this.emailForm.get('emails') as FormArray;
  }

  // 2. Méthode qui retourne un FormGroup avec email et type
  createEmailControl(): FormGroup {
    return this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      type: ['personnel', [Validators.required]]  // type: personnel, professionnel, autre
    });
  }

  // 4. Méthode pour ajouter un nouvel email
  addEmail() {
    this.emails.push(this.createEmailControl());
  }

  // 5. Méthode pour supprimer un email à un index donné
  removeEmail(index: number) {
    this.emails.removeAt(index);
  }

  onSubmit() {
    if (this.emailForm.valid) {
      console.log('Emails soumis:', this.emailForm.value);
      alert('Formulaire envoyé avec succès !');
    }
  }
}
