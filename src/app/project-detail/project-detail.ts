import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { trigger, transition, style, animate } from '@angular/animations';
import { Subscription } from 'rxjs';
import { Project, ProjectService } from '../services/projet';


@Component({
  selector: 'app-project-detail',
  standalone: true,
  animations: [
    trigger('notificationAnimation', [
      transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('300ms ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ transform: 'translateX(100%)', opacity: 0 }))
      ])
    ])
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    RouterOutlet,
    RouterLinkActive
  ],
  templateUrl: './project-detail.html',
  styleUrls: ['./project-detail.css']
})
export class ProjectDetail implements OnInit, OnDestroy {
  projectId!: number;
  project: Project | null = null;
  isLoading = true;
  private subscription!: Subscription;

  notificationMessage: string = '';
  notificationType: 'success' | 'error' = 'success';
  private notificationTimeout: any;

  // Propriétés pour le formulaire
  newTaskTitle: string = '';
  newTaskPriority: string = 'Moyenne';
  newTaskStatus: string = 'En cours';

  constructor(
    private projectService: ProjectService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.subscription = this.route.data.subscribe(data => {
      this.project = data['project'] || null;
      this.projectId = this.project?.id || 0;
      this.isLoading = false;
    });
  }

  loadProject() {
    if (this.projectId) {
      this.project = this.projectService.getProjectById(this.projectId) || null;
    }
  }

  addTask() {
    if (!this.newTaskTitle.trim()) {
      this.showNotification('Veuillez saisir un titre pour la tâche', 'error');
      return;
    }

    if (!this.project) {
      this.showNotification('Projet non trouvé', 'error');
      return;
    }

    const newTask = {
      title: this.newTaskTitle,
      priority: this.newTaskPriority as 'Haute' | 'Moyenne' | 'Basse',
      status: this.newTaskStatus as 'En attente' | 'En cours' | 'Terminé',
      createdAt: new Date()
    };

    this.projectService.addTask(this.project.id, newTask);
    this.loadProject();
    this.showNotification('Tâche ajoutée avec succès', 'success');

    this.newTaskTitle = '';
    this.newTaskPriority = 'Moyenne';
    this.newTaskStatus = 'En cours';
  }

  private showNotification(message: string, type: 'success' | 'error') {
    if (this.notificationTimeout) clearTimeout(this.notificationTimeout);
    this.notificationMessage = message;
    this.notificationType = type;
    this.notificationTimeout = setTimeout(() => {
      this.notificationMessage = '';
    }, 3000);
  }

  getProgress(): number {
    if (!this.project?.tasks || this.project.tasks.length === 0) return 0;
    const completedTasks = this.project.tasks.filter((t: any) => t.status === 'Terminé').length;
    return Math.round((completedTasks / this.project.tasks.length) * 100);
  }

  getProgressColor(): string {
    const progress = this.getProgress();
    if (progress < 30) return 'bg-red-500';
    if (progress < 70) return 'bg-yellow-500';
    return 'bg-green-500';
  }

  getProgressStatus(): string {
    const progress = this.getProgress();
    if (progress === 0) return 'Non commencé';
    if (progress === 100) return 'Terminé';
    if (progress < 30) return 'Début';
    if (progress < 70) return 'En cours';
    return 'Presque fini';
  }

  getCompletedTasksCount(): number {
    return this.project?.tasks?.filter((t: any) => t.status === 'Terminé').length || 0;
  }

  getTotalTasksCount(): number {
    return this.project?.tasks?.length || 0;
  }

  ngOnDestroy() {
    if (this.notificationTimeout) clearTimeout(this.notificationTimeout);
    if (this.subscription) this.subscription.unsubscribe();
  }
}
