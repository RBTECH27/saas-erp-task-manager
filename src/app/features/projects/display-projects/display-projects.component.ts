import { ProjectService } from '../../../core/services/project.service';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-display-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './display-projects.component.html',
  styleUrls: ['./display-projects.component.css']
})
export class DisplayProjectsComponent implements OnInit {

  // Holds all projects retrieved from backend
  projects: any[] = [];

  // Loading state used for UI feedback
  loading = false;

  constructor(
    private projectService: ProjectService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  /**
   * Lifecycle hook
   * Loads projects when component is initialized
   */
  ngOnInit(): void {
    this.loadProjects();
  }

  /**
   * Fetch all projects from backend API
   * Ensures tasks array is always defined
   */
  loadProjects(): void {
    this.loading = true;

    this.projectService.getProjects().subscribe({
      next: (data) => {

        this.projects = (data || []).map((project: any) => ({
          ...project,
          tasks: project.tasks || []
        }));

        this.loading = false;
        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Failed to load projects', error);
        this.loading = false;
      }
    });
  }

  /**
   * Update project basic fields
   * Uses simple prompt-based editing
   */
  updateProject(project: any): void {

    const newName = prompt('Enter new project name', project.name);
    if (newName === null) return;

    const newBudget = prompt('Enter new budget', project.budget);

    const updatedData = {
      name: newName,
      budget: newBudget ? Number(newBudget) : project.budget
    };

    this.projectService.updateProject(project.id, updatedData).subscribe({
      next: (updated) => {

        const index = this.projects.findIndex(p => p.id === project.id);

        if (index !== -1) {
          this.projects[index] = {
            ...this.projects[index],
            ...updated
          };
        }

        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Project update failed', error);
      }
    });
  }

  /**
   * Delete a project after user confirmation
   */
  deleteProject(id: number): void {

    const confirmed = confirm('Are you sure you want to delete this project?');
    if (!confirmed) return;

    this.projectService.deleteProject(id).subscribe({
      next: () => {
        this.projects = this.projects.filter(project => project.id !== id);
        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Project deletion failed', error);
      }
    });
  }

  /**
   * Navigate back to employee dashboard
   */
  goBack(): void {
    this.router.navigate(['/operations/employee']);
  }

  /**
   * TrackBy function for ngFor optimization
   */
  trackById(index: number, item: any): number {
    return item.id;
  }
}