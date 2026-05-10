// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';
import { RouteReuseStrategy } from '@angular/router';
import { routes } from './app/app.routes';
import { AppComponent } from './app/app';
import { CustomRouteReuseStrategy } from './app/core/strategies/custom-route-reuse.strategy';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),  // ✅ Ajouter le router
    provideAnimations(),     // ✅ Pour les animations
    {
      provide: RouteReuseStrategy,
      useClass: CustomRouteReuseStrategy
    }
  ]
}).catch(err => console.error(err));
