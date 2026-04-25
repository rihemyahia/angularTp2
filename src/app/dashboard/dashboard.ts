import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Project, ProjectService, Task } from '../services/projet';
import { PriorityColorPipe } from '../pipes/priority-color-pipe';
import { FriendlyDatePipe } from '../pipes/friendly-date-pipe';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, PriorityColorPipe, FriendlyDatePipe],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit, OnDestroy {

  projects: Project[] = [];
  private subscription!: Subscription;

  totalProjects: number = 0;
  totalTasks: number = 0;
  completedTasks: number = 0;
  globalProgress: number = 0;
  recentTasks: any[] = [];
  projectsByStatus: any = {
    'En cours': 0,
    'Terminé': 0,
    'En attente': 0
  };

  constructor(private projectService: ProjectService) {}

  ngOnInit() {
    this.subscription = this.projectService.projects$.subscribe(projects => {
      this.projects = projects;
      this.calculateStatistics();
      this.extractRecentTasks();
    });
  }

  calculateStatistics() {
    const stats = this.projectService.getStatistics();
    this.totalProjects = stats.totalProjects;
    this.totalTasks = stats.totalTasks;
    this.completedTasks = stats.completedTasks;
    this.globalProgress = stats.globalProgress;
    this.projectsByStatus = stats.projectsByStatus;
  }

  extractRecentTasks() {
    const allTasks: any[] = [];

    this.projects.forEach(project => {
      if (project.tasks) {
        project.tasks.forEach((task: Task) => {
          allTasks.push({
            ...task,
            projectName: project.name,
            projectId: project.id
          });
        });
      }
    });

    this.recentTasks = allTasks
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5);
  }

  getProgressCircleCircumference(): number {
    const radius = 45;
    return 2 * Math.PI * radius;
  }

  getProgressDashoffset(): number {
    const circumference = this.getProgressCircleCircumference();
    return circumference - (this.globalProgress / 100) * circumference;
  }

  getProgressColor(): string {
    if (this.globalProgress < 30) return '#ef4444';
    if (this.globalProgress < 70) return '#f59e0b';
    return '#22c55e';
  }

  getProgressStatus(): string {
    if (this.globalProgress === 0) return 'Non commencé';
    if (this.globalProgress === 100) return 'Terminé';
    if (this.globalProgress < 30) return 'Début';
    if (this.globalProgress < 70) return 'En cours';
    return 'Presque fini';
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
