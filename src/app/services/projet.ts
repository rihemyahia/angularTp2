import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Task {
  id: number;
  title: string;
  priority: 'Haute' | 'Moyenne' | 'Basse';
  status: 'En attente' | 'En cours' | 'Terminé';
  createdAt: Date;
  progress?: number;      // ✅ Optionnel
  description?: string;   // ✅ Optionnel
}

export interface Project {
  id: number;
  name: string;
  description: string;
  status: 'En attente' | 'En cours' | 'Terminé';
  createdAt: Date;
  updatedAt: Date;
  tasks: Task[];
}

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private projectsSubject = new BehaviorSubject<Project[]>([
    {
      id: 1,
      name: 'Refonte Site Web',
      description: 'Refonte complète du site corporate avec Angular',
      status: 'En cours',
      createdAt: new Date('2024-03-15'),
      updatedAt: new Date('2024-03-20'),
      tasks: [
        { id: 101, title: 'Maquettes UI/UX', priority: 'Haute', status: 'Terminé', createdAt: new Date('2024-03-16'), progress: 100 },
        { id: 102, title: 'Développement Frontend', priority: 'Haute', status: 'En cours', createdAt: new Date('2024-03-17'), progress: 60 },
        { id: 103, title: 'Tests d\'intégration', priority: 'Moyenne', status: 'En attente', createdAt: new Date('2024-03-18'), progress: 0 }
      ]
    },
    {
      id: 2,
      name: 'Application Mobile',
      description: 'Développement application iOS et Android',
      status: 'En cours',
      createdAt: new Date('2024-03-01'),
      updatedAt: new Date('2024-03-15'),
      tasks: [
        { id: 104, title: 'Design System', priority: 'Haute', status: 'Terminé', createdAt: new Date('2024-03-02'), progress: 100 },
        { id: 105, title: 'API Integration', priority: 'Haute', status: 'En cours', createdAt: new Date('2024-03-05'), progress: 40 },
        { id: 106, title: 'Tests unitaires', priority: 'Moyenne', status: 'En attente', createdAt: new Date('2024-03-10'), progress: 0 }
      ]
    },
    {
      id: 3,
      name: 'Campagne Marketing',
      description: 'Campagne publicitaire Q2 2024',
      status: 'Terminé',
      createdAt: new Date('2024-02-20'),
      updatedAt: new Date('2024-03-10'),
      tasks: [
        { id: 107, title: 'Stratégie', priority: 'Haute', status: 'Terminé', createdAt: new Date('2024-02-21'), progress: 100 },
        { id: 108, title: 'Création contenu', priority: 'Moyenne', status: 'Terminé', createdAt: new Date('2024-02-25'), progress: 100 },
        { id: 109, title: 'Publication', priority: 'Basse', status: 'Terminé', createdAt: new Date('2024-03-01'), progress: 100 }
      ]
    },
    {
      id: 4,
      name: 'Formation Équipe',
      description: 'Formation Angular 17 pour les développeurs',
      status: 'En attente',
      createdAt: new Date('2024-03-18'),
      updatedAt: new Date('2024-03-18'),
      tasks: [
        { id: 110, title: 'Préparation supports', priority: 'Moyenne', status: 'En attente', createdAt: new Date('2024-03-18'), progress: 0 },
        { id: 111, title: 'Planning sessions', priority: 'Basse', status: 'En attente', createdAt: new Date('2024-03-19'), progress: 0 }
      ]
    },
    {
      id: 5,
      name: 'Migration Base de données',
      description: 'Migration vers PostgreSQL 16',
      status: 'En cours',
      createdAt: new Date('2024-03-10'),
      updatedAt: new Date('2024-03-19'),
      tasks: [
        { id: 112, title: 'Backup données', priority: 'Haute', status: 'Terminé', createdAt: new Date('2024-03-11'), progress: 100 },
        { id: 113, title: 'Migration schéma', priority: 'Haute', status: 'En cours', createdAt: new Date('2024-03-12'), progress: 70 },
        { id: 114, title: 'Tests validation', priority: 'Moyenne', status: 'En attente', createdAt: new Date('2024-03-15'), progress: 0 }
      ]
    }
  ]);

  projects$ = this.projectsSubject.asObservable();

  getProjects(): Project[] {
    return this.projectsSubject.value;
  }

  getProjectById(id: number): Project | undefined {
    return this.projectsSubject.value.find(p => p.id === id);
  }

  addProject(project: Omit<Project, 'id'>): void {
    const currentProjects = this.projectsSubject.value;
    const newProject: Project = {
      ...project,
      id: Date.now()
    };
    this.projectsSubject.next([...currentProjects, newProject]);
  }

  deleteProject(projectId: number): void {
    const currentProjects = this.projectsSubject.value;
    this.projectsSubject.next(currentProjects.filter(p => p.id !== projectId));
  }

  addTask(projectId: number, task: Omit<Task, 'id'>): void {
    const currentProjects = this.projectsSubject.value;
    const projectIndex = currentProjects.findIndex(p => p.id === projectId);

    if (projectIndex !== -1) {
      const newTask: Task = {
        ...task,
        id: Date.now(),
        progress: task.status === 'Terminé' ? 100 : 0
      };

      currentProjects[projectIndex].tasks.push(newTask);
      currentProjects[projectIndex].updatedAt = new Date();
      this.projectsSubject.next([...currentProjects]);
    }
  }

  updateTask(projectId: number, taskId: number, updatedTask: Partial<Task>): void {
    const currentProjects = this.projectsSubject.value;
    const projectIndex = currentProjects.findIndex(p => p.id === projectId);

    if (projectIndex !== -1) {
      const taskIndex = currentProjects[projectIndex].tasks.findIndex(t => t.id === taskId);
      if (taskIndex !== -1) {
        currentProjects[projectIndex].tasks[taskIndex] = {
          ...currentProjects[projectIndex].tasks[taskIndex],
          ...updatedTask
        };
        currentProjects[projectIndex].updatedAt = new Date();
        this.projectsSubject.next([...currentProjects]);
      }
    }
  }

  deleteTask(projectId: number, taskId: number): void {
    const currentProjects = this.projectsSubject.value;
    const projectIndex = currentProjects.findIndex(p => p.id === projectId);

    if (projectIndex !== -1) {
      currentProjects[projectIndex].tasks = currentProjects[projectIndex].tasks.filter(t => t.id !== taskId);
      currentProjects[projectIndex].updatedAt = new Date();
      this.projectsSubject.next([...currentProjects]);
    }
  }

  getStatistics() {
    const projects = this.projectsSubject.value;

    const totalProjects = projects.length;
    let totalTasks = 0;
    let completedTasks = 0;

    const projectsByStatus: any = {
      'En cours': 0,
      'Terminé': 0,
      'En attente': 0
    };

    projects.forEach(project => {
      if (projectsByStatus.hasOwnProperty(project.status)) {
        projectsByStatus[project.status]++;
      }

      if (project.tasks) {
        totalTasks += project.tasks.length;
        completedTasks += project.tasks.filter(t => t.status === 'Terminé').length;
      }
    });

    return {
      totalProjects,
      totalTasks,
      completedTasks,
      globalProgress: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0,
      projectsByStatus
    };
  }
}
