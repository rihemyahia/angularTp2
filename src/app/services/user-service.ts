import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface UserExistsResponse {
  exists: boolean;
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private existingEmails: string[] = [
    'john.doe@example.com',
    'jane.smith@example.com',
    'yahiarihem377@gmail.com'
  ];

  // Version avec délai FIXE de 1 seconde (plus prévisible)
  checkEmailExists(email: string): Observable<UserExistsResponse> {
    const exists = this.existingEmails.includes(email.toLowerCase());

    return of({
      exists: exists,
      message: exists ? 'Cet email est déjà utilisé' : 'Email disponible'
    }).pipe(delay(1000)); // Délai fixe de 1 seconde
  }

  addEmail(email: string): void {
    const emailLower = email.toLowerCase();
    if (!this.existingEmails.includes(emailLower)) {
      this.existingEmails.push(emailLower);
    }
  }
}
