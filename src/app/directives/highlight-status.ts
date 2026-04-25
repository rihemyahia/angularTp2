import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightStatus]',
  standalone: true // Très important pour ton projet
})
export class HighlightStatusDirective implements OnChanges {
  // Cette propriété reçoit le statut (En cours, Terminé, etc.)
  @Input('appHighlightStatus') status: string = '';

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges() {
    this.applyStyle();
  }

  private applyStyle() {
    // Logique demandée dans la Partie 2, Question 3 du TP
    let bgColor = 'bg-gray-100';
    let textColor = 'text-gray-800';

    if (this.status === 'En cours') {
      bgColor = 'bg-yellow-100';
      textColor = 'text-yellow-800';
    } else if (this.status === 'Terminé') {
      bgColor = 'bg-green-100';
      textColor = 'text-green-800';
    }

    // On applique les classes Tailwind à l'élément
    const classes = `px-2 py-1 rounded-full text-xs font-medium border ${bgColor} ${textColor}`;
    this.renderer.setAttribute(this.el.nativeElement, 'class', classes);
  }
}