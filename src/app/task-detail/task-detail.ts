// task-detail.ts (version améliorée)
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProjectService, Project, Task } from '../services/projet';
import { trigger, transition, style, animate } from '@angular/animations';
import { Subscription } from 'rxjs';
import { CommentFormComponent } from '../comment-form/comment-form.component';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, CommentFormComponent],
  templateUrl: './task-detail.html',
  styleUrls: ['./task-detail.css'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-20px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class TaskDetailComponent implements OnInit, OnDestroy {
  projectId!: number;
  taskIndex!: number;
  project: Project | null = null;
  task: Task | null = null;
  private subscription!: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private projectService: ProjectService
  ) {}

  ngOnInit() {
    this.subscription = this.route.paramMap.subscribe(params => {
      const projectIdStr = params.get('projectId');
      const taskIdStr = params.get('taskId');

      if (!projectIdStr || !taskIdStr ||
          projectIdStr === 'null' || projectIdStr === 'undefined' ||
          taskIdStr === 'null' || taskIdStr === 'undefined') {
        console.error('Invalid parameters');
        return;
      }

      this.projectId = Number(projectIdStr);
      this.taskIndex = Number(taskIdStr);

      if (!isNaN(this.projectId) && !isNaN(this.taskIndex)) {
        this.loadData();
      }
    });

    // Handle fragment navigation for auto-scroll
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        setTimeout(() => {
          const element = document.getElementById(fragment);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      }
    });
  }

  loadData() {
    const project = this.projectService.getProjectById(this.projectId);
    this.project = project || null;

    if (this.project && this.taskIndex >= 0 && this.taskIndex < this.project.tasks.length) {
      this.task = this.project.tasks[this.taskIndex];
    }
  }

  goToBoard() {
    this.router.navigate(['/projects', this.projectId, 'board']);
  }

  getFormattedDate(date: Date | undefined): string {
    if (!date) return 'Date inconnue';
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  getStatusClass(): string {
    if (!this.task) return '';
    switch (this.task.status) {
      case 'Terminé': return 'bg-green-100 text-green-800 border-green-200';
      case 'En cours': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  }

  getPriorityClass(): string {
    if (!this.task) return '';
    switch (this.task.priority) {
      case 'Haute': return 'text-red-600 font-bold';
      case 'Moyenne': return 'text-yellow-600 font-semibold';
      default: return 'text-green-600';
    }
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
