import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TaskService } from '../../../core/services/task.service';

@Component({
  selector: 'app-display-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './display-tasks.component.html',
  styleUrls: ['./display-tasks.component.css']
})
export class DisplayTasksComponent implements OnInit {

  tasks: any[] = [];
  loading = false;

  constructor(
    private taskService: TaskService,
    private cdr: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
    console.log("🚀 COMPONENT INIT");
    this.loadTasks();
  }

  // =========================
  // LOAD TASKS
  // =========================
  loadTasks() {
    this.loading = true;

    this.taskService.getTasks().subscribe({
      next: (data) => {
        console.log("📦 TASKS RESPONSE =", data);

        this.tasks = data || [];

        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error("ERROR TASKS:", err);
        this.loading = false;
      }
    });
  }

  // =========================
  // UPDATE TASK (FULL EDIT)
  // =========================
  updateTask(task: any) {

    const title = prompt("Title", task.title);
    const description = prompt("Description", task.description);
    const status = prompt("Status (todo / in_progress / done)", task.status);
    const priority = prompt("Priority (low / medium / high)", task.priority);

    if (!title) return;

    const updatedTask = {
      title,
      description,
      status,
      priority
    };

    this.taskService.updateTask(task.id, updatedTask).subscribe({
      next: (updated) => {

        const index = this.tasks.findIndex(t => t.id === task.id);
        if (index !== -1) {
          this.tasks[index] = updated;
        }

      },
      error: (err) => {
        console.error("UPDATE ERROR:", err);
      }
    });
  }

  // =========================
  // DELETE TASK
  // =========================
  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter(t => t.id !== id);
      },
      error: (err) => {
        console.error("DELETE ERROR:", err);
      }
    });
  }

  // =========================
  // NAVIGATION
  // =========================
  goBack() {
    this.router.navigate(['/operations/employee']);
  }

  trackById(index: number, item: any): number {
    return item.id;
  }
}