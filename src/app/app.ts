import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationStart, NavigationEnd, NavigationError } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { signal } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Global Loading Bar -->
      <div *ngIf="isLoading()" class="fixed top-0 left-0 right-0 h-1 bg-indigo-600 z-50 animate-pulse"></div>

      <!-- Barre de navigation -->
      <nav class="bg-white shadow-md sticky top-0 z-40">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center">
              <h1 class="text-2xl font-bold text-indigo-600">📋 ProjectManager</h1>
            </div>

            <!-- Menu de navigation -->
            <div class="flex space-x-4 items-center">
              <a routerLink="/dashboard"
                 routerLinkActive="text-indigo-600 border-b-2 border-indigo-600"
                 class="px-3 py-2 text-gray-700 hover:text-indigo-600 transition-colors font-medium">
                Dashboard
              </a>
              <a routerLink="/projects"
                 routerLinkActive="text-indigo-600 border-b-2 border-indigo-600"
                 class="px-3 py-2 text-gray-700 hover:text-indigo-600 transition-colors font-medium">
                Projets
              </a>

              <!-- Admin link (only for admin users) -->
              <a *ngIf="authService.isAdmin()"
                 routerLink="/admin"
                 routerLinkActive="text-indigo-600 border-b-2 border-indigo-600"
                 class="px-3 py-2 text-gray-700 hover:text-indigo-600 transition-colors font-medium">
                Admin
              </a>

              <!-- Auth buttons -->
              <div *ngIf="!authService.isLoggedIn()" class="flex space-x-2">
                <a routerLink="/login"
                   class="px-4 py-2 text-indigo-600 border border-indigo-600 rounded-md hover:bg-indigo-50 transition-colors font-medium">
                  Connexion
                </a>
              </div>

              <div *ngIf="authService.isLoggedIn()" class="flex items-center space-x-2">
                <span class="text-sm text-gray-600">
                  {{ authService.isAdmin() ? 'Admin' : 'Utilisateur' }}
                </span>
                <button (click)="logout()"
                        class="px-4 py-2 text-red-600 border border-red-600 rounded-md hover:bg-red-50 transition-colors font-medium">
                  Déconnexion
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <!-- Contenu principal -->
      <main>
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'projectManagerNew';
  authService = inject(AuthService);
  router = inject(Router);
  isLoading = signal(false);

  private destroy$ = new Subject<void>();

  ngOnInit() {
    this.router.events
      .pipe(takeUntil(this.destroy$))
      .subscribe(event => {
        if (event instanceof NavigationStart) {
          this.isLoading.set(true);
        } else if (event instanceof NavigationEnd || event instanceof NavigationError) {
          this.isLoading.set(false);
        }
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/dashboard']);
  }
}
