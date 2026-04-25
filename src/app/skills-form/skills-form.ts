// skills-form.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators, ValidationErrors } from '@angular/forms';

// Validateur personnalisé pour vérifier au moins 3 compétences
function minCompetencesValidator(min: number) {
  return (formGroup: FormGroup): ValidationErrors | null => {
    const skillsArray = formGroup.get('skills') as FormArray;
    if (skillsArray && skillsArray.length > 0 && skillsArray.length < min) {
      return { minCompetences: { required: min, actual: skillsArray.length } };
    }
    return null;
  };
}

@Component({
  selector: 'app-skills-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './skills-form.html',
  styleUrls: ['./skills-form.css']
})
export class SkillsFormComponent {
  skillsForm: FormGroup;

  constructor(private fb: FormBuilder) {
    // Création du formulaire avec validateur personnalisé au niveau du groupe
    this.skillsForm = this.fb.group({
      skills: this.fb.array([])
    }, {
      validators: minCompetencesValidator(3)  // 2. Validateur au niveau du FormGroup
    });
  }

  // Getter pour le FormArray
  get skills(): FormArray {
    return this.skillsForm.get('skills') as FormArray;
  }

  // 1. Créer un FormGroup pour une compétence
  createSkillControl(): FormGroup {
    return this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      niveau: ['', [Validators.required, Validators.min(1), Validators.max(5)]]
    });
  }

  // Ajouter une compétence
  addSkill() {
    this.skills.push(this.createSkillControl());
  }

  // Supprimer une compétence
  removeSkill(index: number) {
    this.skills.removeAt(index);
    // Marquer le formulaire comme touché pour afficher l'erreur
    this.skillsForm.markAsTouched();
  }

  onSubmit() {
    if (this.skillsForm.valid) {
      console.log('Compétences soumises:', this.skillsForm.value);
      alert('Compétences enregistrées !');
    }
  }
}
