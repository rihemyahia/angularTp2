import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Barre de navigation -->
      <nav class="bg-white shadow-md sticky top-0 z-40">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center">
              <h1 class="text-2xl font-bold text-indigo-600">📋 ProjectManager</h1>
            </div>

            <!-- Menu de navigation -->
            <div class="flex space-x-4">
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
export class AppComponent {
  title = 'projectManagerNew';
}
