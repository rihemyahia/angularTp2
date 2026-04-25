// user-address-form.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-address-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-address-form.html',
  styleUrls: ['./user-address-form.css']
})
export class UserAddressFormComponent {
  userForm: FormGroup;

  constructor(private fb: FormBuilder) {
    // 1. Créer un FormGroup imbriqué "adresse" dans le FormGroup principal
    this.userForm = this.fb.group({
      // Informations personnelles
      nom: ['', [Validators.required, Validators.minLength(2)]],
      prenom: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],

      // 1. FormGroup imbriqué pour l'adresse
      adresse: this.fb.group({
        rue: ['', [Validators.required, Validators.minLength(5)]],
        codePostal: ['', [Validators.required, Validators.pattern('[0-9]{5}')]],
        ville: ['', [Validators.required, Validators.minLength(2)]],
        pays: ['', [Validators.required, Validators.minLength(2)]]
      })
    });
  }

  // 3. Getter pour le FormGroup imbriqué
  get adresse(): FormGroup {
    return this.userForm.get('adresse') as FormGroup;
  }

  // Getters pour les champs personnels
  get nom() { return this.userForm.get('nom'); }
  get prenom() { return this.userForm.get('prenom'); }
  get email() { return this.userForm.get('email'); }

  // Getters pour les champs d'adresse
  get rue() { return this.adresse.get('rue'); }
  get codePostal() { return this.adresse.get('codePostal'); }
  get ville() { return this.adresse.get('ville'); }
  get pays() { return this.adresse.get('pays'); }

  onSubmit() {
    if (this.userForm.valid) {
      console.log('Formulaire soumis:', this.userForm.value);
      alert('Utilisateur enregistré avec succès !');
    } else {
      this.userForm.markAllAsTouched();
      alert('Veuillez corriger les erreurs');
    }
  }
}
