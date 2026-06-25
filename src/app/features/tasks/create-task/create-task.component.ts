import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-task.component.html',
  styleUrls: ['./create-task.component.css']
})
export class CreateTaskComponent {

  title = '';
  description = '';
  status = 'todo';
  priority = 'medium';

  projectId: number | null = null; // 🔥 AJOUT IMPORTANT

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  createTask() {

    const payload = {
      title: this.title,
      description: this.description,
      status: this.status,
      priority: this.priority,
      project_id: this.projectId   // 🔥 OBLIGATOIRE
    };

    console.log("TASK PAYLOAD =", payload);

    this.http.post('http://127.0.0.1:8000/api/tasks/', payload)
      .subscribe({
        next: (res) => {
          console.log('TASK CREATED:', res);
          alert('Task created');
          this.router.navigate(['/operations']);
        },
        error: (err) => {
          console.log('CREATE TASK ERROR:', err);
          alert('Error creating task');
        }
      });
  }

  goBack() {
    this.router.navigate(['/operations']);
  }
}