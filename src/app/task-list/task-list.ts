import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { PriorityColorPipe } from '../pipes/priority-color-pipe';
import { StatusBadge } from '../status-badge/status-badge';
import { Task } from '../services/projet';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, PriorityColorPipe, StatusBadge],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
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
    trigger('staggerTasks', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(-10px)' }),
          stagger('50ms', [
            animate('200ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true }),
        query(':leave', [
          stagger('50ms', [
            animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(10px)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('toastAnimation', [
      transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('300ms ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ transform: 'translateX(100%)', opacity: 0 }))
      ])
    ])
  ]
})
export class TaskList implements OnInit, OnChanges {

  // Filtrage par priorité
  selectedPriority: string = 'Toutes';
  filteredTasks: Task[] = [];
  priorityOptions = ['Toutes', 'Haute', 'Moyenne', 'Basse'];

  @Input() tasks: any[] = [];
  @Output() taskAdded = new EventEmitter<any>();
  @Output() taskDeleted = new EventEmitter<number>();
  @Output() taskStatusChanged = new EventEmitter<{ task: any, newStatus: string }>();
  @Output() taskProgressUpdated = new EventEmitter<{ task: any, progress: number }>();
  @Input() project: any;

  // Propriétés pour le formulaire d'ajout
  newTaskTitle: string = '';
  newTaskPriority: string = 'Moyenne';
  newTaskStatus: string = 'En attente';
  showAddForm: boolean = false;

  // Listes déroulantes
  priorities = ['Haute', 'Moyenne', 'Basse'];
  statuses = ['En attente', 'En cours', 'Terminé'];

  // Notification
  notificationMessage: string = '';
  notificationType: 'success' | 'error' = 'success';
  private notificationTimeout: any;

  ngOnInit() {
    this.filteredTasks = [...this.tasks];
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['tasks']) {
      this.filteredTasks = [...this.tasks];
      this.applyFilter();
    }
  }

  // Méthode de filtrage
  applyFilter() {
    if (this.selectedPriority === 'Toutes') {
      this.filteredTasks = [...this.tasks];
    } else {
      this.filteredTasks = this.tasks.filter(task =>
        task.priority === this.selectedPriority
      );
    }
  }

  // Afficher la notification
  private showNotification(message: string, type: 'success' | 'error'): void {
    if (this.notificationTimeout) {
      clearTimeout(this.notificationTimeout);
    }
    this.notificationMessage = message;
    this.notificationType = type;
    this.notificationTimeout = setTimeout(() => {
      this.notificationMessage = '';
    }, 3000);
  }

  // Ajouter une tâche
  addTask(): void {
    if (!this.newTaskTitle.trim()) {
      this.showNotification('Veuillez entrer un titre pour la tâche', 'error');
      return;
    }

    const newTask = {
      id: Date.now(),
      title: this.newTaskTitle,
      priority: this.newTaskPriority,
      status: this.newTaskStatus,
      description: '',
      progress: 0,
      createdAt: new Date()
    };

    this.tasks = [...this.tasks, newTask];
    this.filteredTasks = [...this.tasks];
    this.applyFilter();
    this.taskAdded.emit(newTask);
    this.showNotification('Tâche ajoutée avec succès', 'success');
    this.resetForm();
  }

  // Supprimer une tâche
  deleteTask(taskId: number, taskTitle: string): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer la tâche "${taskTitle}" ?`)) {
      this.tasks = this.tasks.filter(task => task.id !== taskId);
      this.filteredTasks = [...this.tasks];
      this.applyFilter();
      this.taskDeleted.emit(taskId);
      this.showNotification('Tâche supprimée avec succès', 'success');
    }
  }

  // Changer le statut d'une tâche
  changeTaskStatus(task: any, newStatus: string): void {
    const oldStatus = task.status;
    task.status = newStatus;

    if (newStatus === 'Terminé') {
      task.progress = 100;
    } else if (oldStatus === 'Terminé' && newStatus !== 'Terminé') {
      task.progress = 50;
    }

    this.taskStatusChanged.emit({ task, newStatus });
    this.showNotification(`Statut changé : ${oldStatus} → ${newStatus}`, 'success');
  }

  // Mettre à jour la progression
  updateProgress(task: any, progress: number): void {
    task.progress = progress;
    if (progress === 100) {
      task.status = 'Terminé';
    } else if (progress > 0 && task.status === 'Terminé') {
      task.status = 'En cours';
    }
    this.showNotification(`Progression: ${progress}%`, 'success');
    this.taskProgressUpdated.emit({ task, progress });
  }

  // Réinitialiser le formulaire
  public resetForm(): void {
    this.newTaskTitle = '';
    this.newTaskPriority = 'Moyenne';
    this.newTaskStatus = 'En attente';
    this.showAddForm = false;
  }

  // Formater la date
  getFormattedDate(): string {
    const date = new Date();
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  // Classes CSS pour le statut
  getTaskClasses(status: string) {
    return {
      'task-in-progress': status === 'En cours',
      'task-completed': status === 'Terminé',
      'task-pending': status === 'En attente',
      'border-l-4': true,
      'shadow-sm': true,
      'transition-all': true,
      'duration-200': true
    };
  }

  // TrackBy pour les performances
  trackByTask(index: number, task: any): any {
    return task.id;
  }
}
