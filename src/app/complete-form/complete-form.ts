// complete-form.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../services/user-service';
import { emailExistsValidator } from '../validators/email-exists-validator';
import { matchPasswordValidator, passwordStrengthValidator } from '../validators/custom-validators';

@Component({
  selector: 'app-complete-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './complete-form.html',
  styleUrls: ['./complete-form.css']
})
export class CompleteFormComponent implements OnInit {
  contactForm!: FormGroup;
  isCheckingEmail = false;

  constructor(
    private fb: FormBuilder,
    private userService: UserService
  ) {}

  ngOnInit() {
    // Création du formulaire avec FormBuilder
    this.contactForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      prenom: ['', [Validators.required, Validators.minLength(2)]],

      // Validateur asynchrone en 3ème paramètre
      email: ['',
        [Validators.required, Validators.email],
        [emailExistsValidator(this.userService)]
      ],

      telephone: ['', [Validators.pattern('[0-9]{8}')]],
      message: ['', [Validators.required, Validators.minLength(10)]],
      password: ['', [Validators.required, passwordStrengthValidator()]],
      confirmPassword: ['', Validators.required]
    }, {
      validators: matchPasswordValidator('password', 'confirmPassword')
    });

    // Suivre l'état de validation asynchrone
    this.contactForm.get('email')?.statusChanges.subscribe(status => {
      this.isCheckingEmail = status === 'PENDING';
    });
  }

  // Getters pour faciliter l'accès dans le template
  get nom() { return this.contactForm.get('nom'); }
  get prenom() { return this.contactForm.get('prenom'); }
  get email() { return this.contactForm.get('email'); }
  get telephone() { return this.contactForm.get('telephone'); }
  get message() { return this.contactForm.get('message'); }
  get password() { return this.contactForm.get('password'); }
  get confirmPassword() { return this.contactForm.get('confirmPassword'); }

  // Méthode pour marquer tous les champs comme "touched"
  markFormGroupTouched() {
    Object.keys(this.contactForm.controls).forEach(key => {
      const control = this.contactForm.get(key);
      control?.markAsTouched();
    });
  }

  // Méthode pour réinitialiser le formulaire
  resetForm() {
    this.contactForm.reset();
  }

  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Formulaire soumis:', this.contactForm.value);
      alert('Formulaire envoyé avec succès !');
      this.resetForm();
    } else {
      // Afficher toutes les erreurs si le formulaire est invalide
      this.markFormGroupTouched();
      alert('Veuillez corriger les erreurs dans le formulaire');
    }
  }
}
