// validation-demo.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordStrengthValidator, matchPasswordValidator } from '../validators/custom-validators';
import { UserService } from '../services/user-service';
import { ValidationService } from '../services/validation';
import { emailExistsValidator } from '../validators/email-exists-validator';

@Component({
  selector: 'app-validation-demo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './validation-demo.html',
  styleUrls: ['./validation-demo.css']
})
export class ValidationDemoComponent {
  contactForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    public validationService: ValidationService  // 4. Public pour l'utiliser dans le template
  ) {
    this.contactForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email], [emailExistsValidator(this.userService)]],
      age: ['', [Validators.required, Validators.min(18), Validators.max(100)]],
      codePostal: ['', [Validators.pattern('[0-9]{5}')]],
      password: ['', [Validators.required, passwordStrengthValidator()]],
      confirmPassword: ['', Validators.required]
    }, {
      validators: matchPasswordValidator('password', 'confirmPassword')
    });
  }

  get nom() { return this.contactForm.get('nom'); }
  get email() { return this.contactForm.get('email'); }
  get age() { return this.contactForm.get('age'); }
  get codePostal() { return this.contactForm.get('codePostal'); }
  get password() { return this.contactForm.get('password'); }
  get confirmPassword() { return this.contactForm.get('confirmPassword'); }

  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Formulaire soumis:', this.contactForm.value);
      alert('Succès !');
    } else {
      this.contactForm.markAllAsTouched();
    }
  }
}
