import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusEmoji',
  standalone: true
})
export class StatusEmojiPipe implements PipeTransform {

  private emojiMap: { [key: string]: string } = {
    'Terminé': '✅',
    'En cours': '🔄',
    'En attente': '⏳',
    'Bloqué': '🚫',
    'Annulé': '❌'
  };

  transform(status: string, showText: boolean = true): string {
    if (!status) return '';

    const emoji = this.emojiMap[status] || '📌';
    return showText ? `${emoji} ${status}` : emoji;
  }
}
