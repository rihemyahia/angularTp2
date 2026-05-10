import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { Project, ProjectService } from '../../services/projet';

export const projectResolver: ResolveFn<Project | null> = (route) => {
  const projectService = inject(ProjectService);
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));

  if (!id || isNaN(id)) {
    console.error('ProjectResolver: ID de projet invalide');
    router.navigate(['/projects']);
    return null;
  }

  const project = projectService.getProjectById(id);
  if (!project) {
    console.error('ProjectResolver: projet introuvable');
    router.navigate(['/projects']);
    return null;
  }

  return project;
};
