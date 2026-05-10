import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

// Async validator for email existence
const emailExistsValidator = (control: AbstractControl): Promise<ValidationErrors | null> => {
  return new Promise(resolve => {
    if (!control.value) {
      resolve(null);
      return;
    }
    // Simulate checking if email exists in database
    setTimeout(() => {
      const existingEmails = ['test@example.com', 'admin@test.com'];
      resolve(existingEmails.includes(control.value) ? { emailExists: true } : null);
    }, 500);
  });
};

@Component({
  selector: 'app-comment-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="bg-white rounded-lg shadow p-6">
      <h3 class="text-lg font-semibold mb-4">Ajouter un commentaire</h3>

      <form [formGroup]="commentForm" (ngSubmit)="onSubmit()">
        <!-- Author Field -->
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">Auteur</label>
          <input
            type="text"
            formControlName="author"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Votre nom"
          />
          <div *ngIf="getFieldError('author')" class="text-red-600 text-sm mt-1">
            {{ getFieldError('author') }}
          </div>
        </div>

        <!-- Email Field -->
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            formControlName="email"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="votre@email.com"
          />
          <div *ngIf="getFieldError('email')" class="text-red-600 text-sm mt-1">
            {{ getFieldError('email') }}
          </div>
        </div>

        <!-- Content Field -->
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">Contenu</label>
          <textarea
            formControlName="content"
            rows="4"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Votre commentaire (minimum 10 caractères)"
          ></textarea>
          <div *ngIf="getFieldError('content')" class="text-red-600 text-sm mt-1">
            {{ getFieldError('content') }}
          </div>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          [disabled]="commentForm.invalid"
          class="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          Ajouter commentaire
        </button>
      </form>

      <!-- Success Message -->
      <div *ngIf="successMessage" class="mt-4 p-3 bg-green-100 text-green-800 rounded-md">
        {{ successMessage }}
      </div>
    </div>
  `,
  styles: [`
    textarea {
      resize: vertical;
    }
  `]
})
export class CommentFormComponent implements OnInit {
  commentForm!: FormGroup;
  successMessage = '';
  private successTimeout: any;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.initializeForm();
  }

  private initializeForm() {
    this.commentForm = this.fb.group({
      author: ['', Validators.required],
      email: ['', [Validators.required, Validators.email], [emailExistsValidator]],
      content: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  getFieldError(fieldName: string): string | null {
    const control = this.commentForm.get(fieldName);
    if (!control || !control.touched || !control.errors) {
      return null;
    }

    if (control.errors['required']) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} est requis.`;
    }
    if (control.errors['email']) {
      return 'Email invalide.';
    }
    if (control.errors['emailExists']) {
      return 'Cet email existe déjà.';
    }
    if (control.errors['minlength']) {
      const min = control.errors['minlength'].requiredLength;
      return `Le contenu doit avoir au moins ${min} caractères.`;
    }
    return null;
  }

  onSubmit() {
    if (this.commentForm.valid) {
      const formData = this.commentForm.value;
      console.log('Comment submitted:', formData);

      // Show success message
      this.successMessage = 'Commentaire ajouté avec succès!';

      // Reset form
      this.commentForm.reset();

      // Clear success message after 3 seconds
      if (this.successTimeout) clearTimeout(this.successTimeout);
      this.successTimeout = setTimeout(() => {
        this.successMessage = '';
      }, 3000);
    }
  }
}

