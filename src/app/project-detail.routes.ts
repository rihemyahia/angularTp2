import { Routes } from '@angular/router';
import { ProjectOverviewComponent } from './components/project-overview/project-overview';
import { ProjectBoardComponent } from './components/project-board/project-board';
import { ActivityComponent } from './components/activity/activity';

export const PROJECT_DETAIL_ROUTES: Routes = [
  { path: '', redirectTo: 'overview', pathMatch: 'full' },
  { path: 'overview', component: ProjectOverviewComponent },
  { path: 'board', component: ProjectBoardComponent },
  { path: 'activity', component: ActivityComponent }
];
