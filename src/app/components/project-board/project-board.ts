import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProjectService } from '../../services/projet';

@Component({
  selector: 'app-project-board',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-board.html',
  styleUrls: ['./project-board.css']
})
export class ProjectBoardComponent implements OnInit {
  @Input() project: any;
  @Output() taskStatusChange = new EventEmitter<any>();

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

  getTasksByStatus(status: string): any[] {
    return this.project?.tasks?.filter((t: any) => t.status === status) || [];
  }

  changeStatus(task: any, newStatus: string) {
    task.status = newStatus;
    if (newStatus === 'Terminé') {
      task.progress = 100;
    }
    this.taskStatusChange.emit({ task, newStatus });
  }

  getPriorityColor(priority: string): string {
    switch(priority) {
      case 'Haute': return 'bg-red-100 text-red-800';
      case 'Moyenne': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-green-100 text-green-800';
    }
  }
}
