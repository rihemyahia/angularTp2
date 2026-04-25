// multiple-addresses-form.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-multiple-addresses-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './multiple-addresses-form.html',
  styleUrls: ['./multiple-addresses-form.css']
})
export class MultipleAddressesFormComponent {
  addressesForm: FormGroup;

  constructor(private fb: FormBuilder) {
    // 1. Combiner FormArray et FormGroup pour une liste d'adresses
    this.addressesForm = this.fb.group({
      // FormArray qui commence avec une adresse par défaut
      addresses: this.fb.array([this.createAddressGroup()])
    });
  }

  // Getter pour le FormArray
  get addresses(): FormArray {
    return this.addressesForm.get('addresses') as FormArray;
  }

  // 2. Créer un FormGroup pour chaque adresse
  createAddressGroup(): FormGroup {
    return this.fb.group({
      type: ['domicile', [Validators.required]],  // domicile, travail, autre
      rue: ['', [Validators.required, Validators.minLength(5)]],
      codePostal: ['', [Validators.required, Validators.pattern('[0-9]{5}')]],
      ville: ['', [Validators.required, Validators.minLength(2)]]
    });
  }

  // Ajouter une adresse
  addAddress() {
    this.addresses.push(this.createAddressGroup());
  }

  // Supprimer une adresse
  removeAddress(index: number) {
    this.addresses.removeAt(index);
  }

  // Vérifier si le formulaire est valide (inclut la vérification que le tableau n'est pas vide)
  isFormValid(): boolean {
    return this.addressesForm.valid && this.addresses.length > 0;
  }

  onSubmit() {
    // 3. Valider qu'au moins une adresse est requise
    if (this.addresses.length === 0) {
      alert('Vous devez ajouter au moins une adresse !');
      return;
    }

    if (this.addressesForm.valid) {
      console.log('Adresses soumises:', this.addressesForm.value);
      alert('Adresses enregistrées avec succès !');
    } else {
      this.addressesForm.markAllAsTouched();
      alert('Veuillez corriger les erreurs');
    }
  }
}
