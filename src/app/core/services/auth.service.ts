import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private platformId = inject(PLATFORM_ID);

  loggedIn = signal(false);
  userRole = signal<'user' | 'admin' | null>(null);

  constructor() {
    // Only load from localStorage in browser environment
    if (isPlatformBrowser(this.platformId)) {
      this.loggedIn.set(this.loadLoginState());
      this.userRole.set(this.loadUserRole());
    }
  }

  private loadLoginState(): boolean {
    if (!isPlatformBrowser(this.platformId)) return false;
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  private loadUserRole(): 'user' | 'admin' | null {
    if (!isPlatformBrowser(this.platformId)) return null;
    const role = localStorage.getItem('userRole');
    return role as 'user' | 'admin' | null;
  }

  private saveLoginState(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    localStorage.setItem('isLoggedIn', this.loggedIn().toString());
    localStorage.setItem('userRole', this.userRole() || '');
  }

  isLoggedIn(): boolean {
    return this.loggedIn();
  }

  isAdmin(): boolean {
    return this.userRole() === 'admin';
  }

  login(email: string, password: string): boolean {
    // Simulate authentication
    if (email === 'admin@test.com' && password === 'admin123') {
      this.loggedIn.set(true);
      this.userRole.set('admin');
      this.saveLoginState();
      return true;
    } else if (email === 'user@test.com' && password === 'user123') {
      this.loggedIn.set(true);
      this.userRole.set('user');
      this.saveLoginState();
      return true;
    }
    return false;
  }

  logout(): void {
    this.loggedIn.set(false);
    this.userRole.set(null);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('userRole');
    }
  }
}
