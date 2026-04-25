import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { ProjectList } from './project-list/project-list';
import { ProjectDetail } from './project-detail/project-detail';
import { ContactFormComponent } from './contact-form/contact-form';
import { CompleteFormComponent } from './complete-form/complete-form';
import { UserFormComponent } from './user-form/user-form';
import { DynamicEmailFormComponent } from './dynamic-email-form/dynamic-email-form';
import { SkillsFormComponent } from './skills-form/skills-form';
import { UserAddressFormComponent } from './user-address-form/user-address-form';
import { MultipleAddressesFormComponent } from './multiple-addresses-form/multiple-addresses-form';
import { ValidationDemoComponent } from './validation-demo/validation-demo';
import { ValidationWithDirectiveComponent } from './validation-with-directive/validation-with-directive';

export const routes: Routes = [  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'projects', component: ProjectList },
  { path: 'projects/:id', component: ProjectDetail },
  { path: 'projects/:id', component: ProjectDetail },
  { path: 'formsComplete', component: CompleteFormComponent },
  { path: 'userForm', component: UserFormComponent },
  { path: 'dynamicEmailForm', component: DynamicEmailFormComponent },
    { path: 'skillsForm', component: SkillsFormComponent },
    { path: 'userAddressForm', component: UserAddressFormComponent },
    { path: 'validationDemo', component: ValidationDemoComponent },
    { path: 'validationWithDirective', component: ValidationWithDirectiveComponent },

    { path: 'userAddressMultiple', component: MultipleAddressesFormComponent },

  { path: '**', redirectTo: '/dashboard' }
];
