// app.routes.ts
import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { ProjectList } from './project-list/project-list';
import { ProjectDetail } from './project-detail/project-detail';
import { PROJECT_DETAIL_ROUTES } from './project-detail.routes';
import { projectResolver } from './core/resolvers/project.resolver';
import { ContactFormComponent } from './contact-form/contact-form';
import { CompleteFormComponent } from './complete-form/complete-form';
import { UserFormComponent } from './user-form/user-form';
import { DynamicEmailFormComponent } from './dynamic-email-form/dynamic-email-form';
import { SkillsFormComponent } from './skills-form/skills-form';
import { UserAddressFormComponent } from './user-address-form/user-address-form';
import { MultipleAddressesFormComponent } from './multiple-addresses-form/multiple-addresses-form';
import { ValidationDemoComponent } from './validation-demo/validation-demo';
import { ValidationWithDirectiveComponent } from './validation-with-directive/validation-with-directive';
import { TaskDetailComponent } from './task-detail/task-detail';
import { LoginComponent } from './login/login.component';
import { ProjectOverviewComponent } from './components/project-overview/project-overview';
import { ProjectBoardComponent } from './components/project-board/project-board';
import { ActivityComponent } from './components/activity/activity';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';
import { pendingChangesGuard } from './core/guards/pending-changes.guard';


export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'projects', component: ProjectList },
  { path: 'login', component: LoginComponent },

  // Route pour les détails d'une tâche (spécifique)
  { path: 'projects/:projectId/tasks/:taskId/edit', component: TaskDetailComponent, canDeactivate: [pendingChangesGuard] },
  { path: 'projects/:projectId/tasks/:taskId', component: TaskDetailComponent },

  // ⭐ MODIFIER cette route pour ajouter les enfants
  {
    path: 'projects/:id',
    component: ProjectDetail,
    resolve: { project: projectResolver },
    children: PROJECT_DETAIL_ROUTES
  },

  {
    path: 'admin',
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES),
    canActivate: [authGuard, adminGuard]
  },

  // Autres routes (inchangées)
  { path: 'formsComplete', component: CompleteFormComponent },
  { path: 'userForm', component: UserFormComponent },
  { path: 'dynamicEmailForm', component: DynamicEmailFormComponent },
  { path: 'skillsForm', component: SkillsFormComponent },
  { path: 'userAddressForm', component: UserAddressFormComponent },
  { path: 'validationDemo', component: ValidationDemoComponent },
  { path: 'validationWithDirective', component: ValidationWithDirectiveComponent },
  { path: 'userAddressMultiple', component: MultipleAddressesFormComponent },

  // Route 404 - TOUJOURS en dernier
  { path: '**', redirectTo: '/dashboard' }
];
