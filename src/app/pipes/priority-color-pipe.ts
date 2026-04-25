import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'priorityColor',
  standalone: true
})
export class PriorityColorPipe implements PipeTransform {
  
  transform(priority: string, variant: 'text' | 'bg' | 'border' = 'text'): string {
    const priorityLower = priority?.toLowerCase();
    
    const classes = {
      haute: {
        text: 'text-red-600 font-semibold',
        bg: 'bg-red-100 text-red-800 border border-red-200',
        border: 'border-red-500'
      },
      moyenne: {
        text: 'text-yellow-600 font-semibold',
        bg: 'bg-yellow-100 text-yellow-800 border border-yellow-200',
        border: 'border-yellow-500'
      },
      basse: {
        text: 'text-green-600 font-semibold',
        bg: 'bg-green-100 text-green-800 border border-green-200',
        border: 'border-green-500'
      }
    };
    
    switch(priorityLower) {
      case 'haute':
        return classes.haute[variant];
      case 'moyenne':
        return classes.moyenne[variant];
      case 'basse':
        return classes.basse[variant];
      default:
        return variant === 'text' ? 'text-gray-600' : 
               variant === 'bg' ? 'bg-gray-100 text-gray-800' : 
               'border-gray-500';
    }
  }
}