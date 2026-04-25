// custom-validators.ts
import { AbstractControl, ValidationErrors, AsyncValidatorFn } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { map, debounceTime, switchMap } from 'rxjs/operators';
import { UserService } from '../services/user-service';

export function emailExistsValidator(userService: UserService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value || control.value === '') {
      return of(null);
    }

    return of(control.value).pipe(
      debounceTime(500),
      switchMap(email => userService.checkEmailExists(email)),
      map(response => response.exists ? { emailExists: { message: response.message } } : null)
    );
  };
}
