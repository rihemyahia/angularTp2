import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PriorityColorPipe } from '../pipes/priority-color-pipe';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { FriendlyDatePipe } from '../pipes/friendly-date-pipe';
import { TaskList } from '../task-list/task-list';
import { Subscription } from 'rxjs';
import { Project, ProjectService } from '../services/projet';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  animations: [
    trigger('taskAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-20px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateX(20px)' }))
      ])
    ]),
    trigger('listStagger', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(-10px)' }),
          stagger('80ms', [
            animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true }),
        query(':leave', [
          stagger('50ms', [
            animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(10px)' }))
          ])
        ], { optional: true })
      ])
    ]),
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
    PriorityColorPipe,
    FriendlyDatePipe,
    TaskList
  ],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css',
})
export class ProjectDetail implements OnInit, OnDestroy {

  projectId!: number;
  project: Project | null = null;
  private subscription!: Subscription;

  // Gestion des notifications
  notificationMessage: string = '';
  notificationType: 'success' | 'error' = 'success';
  private notificationTimeout: any;

  // Gestion des nouvelles tâches
  newTaskTitle: string = '';
  newTaskPriority: string = 'Moyenne';
  newTaskStatus: string = 'En cours';

  constructor(
    private projectService: ProjectService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Récupérer l'ID depuis l'URL
    this.route.params.subscribe(params => {
      this.projectId = Number(params['id']);
      console.log('📌 ProjectDetail - ID reçu de l\'URL:', this.projectId);
      this.loadProject();
    });
  }

  loadProject() {
    console.log('🔍 loadProject - Recherche ID:', this.projectId);
    if (this.projectId) {
      this.project = this.projectService.getProjectById(this.projectId) || null;
      console.log('📦 Projet trouvé:', this.project);
    }
  }

  // Méthode pour ajouter une tâche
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

    // Utiliser le service
    this.projectService.addTask(this.project.id, newTask);

    // Recharger le projet depuis le service
    this.loadProject();

    this.showNotification('Tâche ajoutée avec succès', 'success');

    // Réinitialiser le formulaire
    this.newTaskTitle = '';
    this.newTaskPriority = 'Moyenne';
    this.newTaskStatus = 'En cours';
  }

  // Méthode pour supprimer une tâche
  deleteTask(taskId: number) {
    if (!this.project) return;

    const task = this.project.tasks.find(t => t.id === taskId);
    if (task && confirm(`Supprimer la tâche "${task.title}" ?`)) {
      // Utiliser le service
      this.projectService.deleteTask(this.project.id, taskId);

      // Recharger le projet
      this.loadProject();

      this.showNotification(`Tâche supprimée avec succès`, 'success');
    }
  }

  // Méthode pour modifier le statut d'une tâche
  updateTaskStatus(task: any, newStatus: string) {
    if (!this.project) return;

    const oldStatus = task.status;

    // Utiliser le service
    this.projectService.updateTask(this.project.id, task.id, {
      status: newStatus as 'En attente' | 'En cours' | 'Terminé'
    });

    // Recharger le projet
    this.loadProject();

    this.showNotification(`Statut mis à jour : ${oldStatus} → ${newStatus}`, 'success');
  }

  // Afficher une notification temporaire
  private showNotification(message: string, type: 'success' | 'error') {
    if (this.notificationTimeout) {
      clearTimeout(this.notificationTimeout);
    }

    this.notificationMessage = message;
    this.notificationType = type;

    this.notificationTimeout = setTimeout(() => {
      this.notificationMessage = '';
    }, 3000);
  }

  // Méthode pour calculer le pourcentage de progression
  getProgress(): number {
    if (!this.project?.tasks || this.project.tasks.length === 0) {
      return 0;
    }

    const completedTasks = this.project.tasks.filter((t: any) => t.status === 'Terminé').length;
    const totalTasks = this.project.tasks.length;

    return Math.round((completedTasks / totalTasks) * 100);
  }

  // Méthode pour obtenir la couleur de la barre selon le pourcentage
  getProgressColor(): string {
    const progress = this.getProgress();
    if (progress < 30) return 'bg-red-500';
    if (progress < 70) return 'bg-yellow-500';
    return 'bg-green-500';
  }

  // Méthode pour obtenir le texte de statut
  getProgressStatus(): string {
    const progress = this.getProgress();
    if (progress === 0) return 'Non commencé';
    if (progress === 100) return 'Terminé';
    if (progress < 30) return 'Début';
    if (progress < 70) return 'En cours';
    return 'Presque fini';
  }

  // Méthode pour formater les dates
  getFormattedDate(): string {
    return new Date().toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  // Méthode pour compter les tâches complétées
  getCompletedTasksCount(): number {
    if (!this.project?.tasks) return 0;
    return this.project.tasks.filter((t: any) => t.status === 'Terminé').length;
  }

  // Méthode pour le nombre total de tâches
  getTotalTasksCount(): number {
    return this.project?.tasks?.length || 0;
  }

  // TrackBy pour améliorer les performances
  trackByTask(index: number, task: any): any {
    return task.id || index;
  }

  // Générer un ID de projet
  getProjectId(): string {
    if (!this.project) return '';
    return `${this.project.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`;
  }

  ngOnDestroy() {
    if (this.notificationTimeout) {
      clearTimeout(this.notificationTimeout);
    }
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
