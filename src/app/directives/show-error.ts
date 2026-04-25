// show-error.directive.ts
import { Directive, Input, OnInit, OnDestroy, ViewContainerRef, TemplateRef } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { Subscription } from 'rxjs';

@Directive({
  selector: '[appShowError]',
  standalone: true
})
export class ShowErrorDirective implements OnInit, OnDestroy {
  @Input('appShowError') control: AbstractControl | null = null;
  @Input() errorType: string = '';

  private statusSubscription: Subscription | null = null;
  private hasError = false;

  constructor(
    private viewContainer: ViewContainerRef,
    private templateRef: TemplateRef<any>
  ) {}

  ngOnInit() {
    if (!this.control || !this.errorType) {
      return;
    }

    // 3. S'abonner à statusChanges pour mettre à jour la vue dynamiquement
    this.statusSubscription = this.control.statusChanges.subscribe(() => {
      this.updateView();
    });

    // Vérification initiale
    this.updateView();
  }

  private updateView() {
    const shouldShow = this.shouldShowError();

    if (shouldShow && !this.hasError) {
      // Afficher le template
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasError = true;
    } else if (!shouldShow && this.hasError) {
      // Cacher le template
      this.viewContainer.clear();
      this.hasError = false;
    }
  }

  private shouldShowError(): boolean {
    if (!this.control || !this.control.errors || !this.control.touched) {
      return false;
    }

    // Gérer les erreurs imbriquées (ex: passwordStrength.uppercase)
    if (this.errorType.includes('.')) {
      const [parent, child] = this.errorType.split('.');
      const parentError = this.control.errors[parent];
      if (parentError && typeof parentError === 'object') {
        return parentError[child] !== undefined;
      }
      return false;
    }

    // Erreur simple
    return this.control.errors[this.errorType] !== undefined;
  }

  ngOnDestroy() {
    if (this.statusSubscription) {
      this.statusSubscription.unsubscribe();
    }
    this.viewContainer.clear();
  }
}
