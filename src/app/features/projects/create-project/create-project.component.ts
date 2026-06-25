import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProjectService } from '../../../core/services/project.service';

@Component({
  selector: 'app-create-project',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-project.component.html',
  styleUrls: ['./create-project.component.css']
})
export class CreateProjectComponent {

  // Object representing the project form model
  project = {
    name: '',
    description: '',
    budget: 0,
    status: 'active',
    priority: 'medium',
    start_date: '',
    end_date: ''
  };

  // Loading state used to disable UI during API request
  loading = false;

  constructor(
    // Service responsible for project-related API calls
    private projectService: ProjectService,

    // Angular router used for navigation after actions
    private router: Router
  ) {}

  // Creates a new project by sending data to backend API
  createProject() {
    this.loading = true;

    this.projectService.createProject(this.project).subscribe({
      next: (res) => {

        // Reset loading state after successful request
        this.loading = false;

        // Navigate to project list after creation success
        this.router.navigate(['/projects']);
      },

      error: (err) => {

        // Reset loading state in case of error
        this.loading = false;
      }
    });
  }

  // Navigates back to operations dashboard
  goBack() {
    this.router.navigate(['/operations']);
  }
}