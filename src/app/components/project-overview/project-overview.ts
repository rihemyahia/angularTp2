import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProjectService } from '../../services/projet';

@Component({
  selector: 'app-project-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-overview.html',
  styleUrls: ['./project-overview.css']
})
export class ProjectOverviewComponent implements OnInit {
  @Input() project: any;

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
  }

  getCompletedTasksCount(): number {
    return this.project?.tasks?.filter((t: any) => t.status === 'Terminé').length || 0;
  }

  getInProgressTasksCount(): number {
    return this.project?.tasks?.filter((t: any) => t.status === 'En cours').length || 0;
  }

  getPendingTasksCount(): number {
    return this.project?.tasks?.filter((t: any) => t.status === 'En attente').length || 0;
  }

  getOverallProgress(): number {
    if (!this.project?.tasks?.length) return 0;
    const total = this.project.tasks.reduce((sum: number, t: any) => sum + (t.progress || 0), 0);
    return Math.round(total / this.project.tasks.length);
  }
}
