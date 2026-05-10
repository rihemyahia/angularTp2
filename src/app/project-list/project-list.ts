import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';
import { TaskList } from '../task-list/task-list';
import { ProjectService, Project } from '../services/projet';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TaskList],
  templateUrl: './project-list.html',
  styleUrl: './project-list.css',
  animations: [
    trigger('listAnimation', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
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
    ]),
    trigger('staggerAnimation', [
      transition(':enter', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(-10px)' }),
          stagger('50ms', [
            animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class ProjectList implements OnInit, OnDestroy {
  isDarkMode: boolean = false;
  searchTerm: string = '';
  notificationMessage: string = '';
  notificationType: 'success' | 'error' = 'success';
  private notificationTimeout: any;
  selectedProjects: Project[] = [];
  projects: Project[] = [];
  selectedProject: Project | null = null;
  private subscription!: Subscription;

  constructor(private projectService: ProjectService) {}

  ngOnInit() {
    this.subscription = this.projectService.projects$.subscribe(projects => {
      this.projects = projects;
      console.log('📋 ProjectList - Projets mis à jour:', this.projects.length);
      console.log('📋 Projets avec IDs:', projects.map(p => ({ id: p.id, name: p.name })));
    });
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  addProject() {
    const newProject = {
      name: `Nouveau Projet ${this.projects.length + 1}`,
      description: 'Description du nouveau projet',
      status: 'En cours' as const,
      createdAt: new Date(),
      updatedAt: new Date(),
      tasks: []
    };

    this.projectService.addProject(newProject);
    this.showNotification('Projet ajouté avec succès', 'success');
  }

  deleteProject(projectId: number): void {
    const projectToDelete = this.projects.find(p => p.id === projectId);
    if (projectToDelete && confirm(`Supprimer "${projectToDelete.name}" ?`)) {
      this.projectService.deleteProject(projectId);
      this.selectedProjects = this.selectedProjects.filter(p => p.id !== projectId);
      if (this.selectedProject?.id === projectId) {
        this.selectedProject = null;
      }
      this.showNotification('Projet supprimé avec succès', 'success');
    }
  }

  private showNotification(message: string, type: 'success' | 'error'): void {
    if (this.notificationTimeout) clearTimeout(this.notificationTimeout);
    this.notificationMessage = message;
    this.notificationType = type;
    this.notificationTimeout = setTimeout(() => this.notificationMessage = '', 3000);
  }

  showDetails(project: Project) {
    this.selectedProject = project;
  }

  closeDetails() {
    this.selectedProject = null;
  }

  toggleTasks(project: Project) {
    const index = this.selectedProjects.indexOf(project);
    index === -1 ? this.selectedProjects.push(project) : this.selectedProjects.splice(index, 1);
  }

  isSelected(project: Project): boolean {
    return this.selectedProjects.includes(project);
  }

  get filteredProjects() {
    if (!this.searchTerm) return this.projects;
    const term = this.searchTerm.toLowerCase();
    return this.projects.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term)
    );
  }

  ngOnDestroy() {
    if (this.notificationTimeout) clearTimeout(this.notificationTimeout);
    if (this.subscription) this.subscription.unsubscribe();
  }
}
