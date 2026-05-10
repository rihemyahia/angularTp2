import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProjectService } from '../../services/projet';

@Component({
  selector: 'app-activity',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activity.html',
  styleUrls: ['./activity.css']
})
export class ActivityComponent implements OnInit {
  @Input() project: any;

  activities: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private projectService: ProjectService
  ) {}

  ngOnInit() {
    if (!this.project) {
      const projectId = Number(this.route.parent?.snapshot.params['id'] || this.route.snapshot.params['id']);
      if (projectId) {
        this.project = this.projectService.getProjectById(projectId);
      }
    }

    this.loadActivities();
  }

  loadActivities() {
    if (!this.project?.tasks) return;

    this.activities = this.project.tasks.map((task: any, index: number) => ({
      id: index,
      message: `Tâche "${task.title}" créée`,
      timestamp: task.createdAt || new Date(),
      type: 'create'
    }));

    this.activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  formatDate(date: Date): string {
    const now = new Date();
    const diff = now.getTime() - new Date(date).getTime();
    const minutes = Math.floor(diff / 60000);

    if (minutes < 1) return "À l'instant";
    if (minutes < 60) return `Il y a ${minutes} min`;

    return new Date(date).toLocaleDateString('fr-FR');
  }

  getActivityIcon(type: string): string {
    return '➕';
  }
}
