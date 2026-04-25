// validation-with-directive.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { passwordStrengthValidator } from '../validators/custom-validators';
import { ShowErrorDirective } from '../directives/show-error';

@Component({
  selector: 'app-validation-with-directive',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ShowErrorDirective],
  templateUrl: './validation-with-directive.html',
  styleUrls: ['./validation-with-directive.css']
})
export class ValidationWithDirectiveComponent {
  contactForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      age: ['', [Validators.required, Validators.min(18), Validators.max(100)]],
      password: ['', [Validators.required, passwordStrengthValidator()]]
    });
  }

  get nom() { return this.contactForm.get('nom'); }
  get email() { return this.contactForm.get('email'); }
  get age() { return this.contactForm.get('age'); }
  get password() { return this.contactForm.get('password'); }

  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Formulaire soumis:', this.contactForm.value);
      alert('Succès !');
    } else {
      this.contactForm.markAllAsTouched();
    }
  }
}
