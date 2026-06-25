import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-pr',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-pr.component.html',
  styleUrls: ['./create-pr.component.css']
})
export class CreatePrComponent implements OnInit {

  pr = {
    title: '',
    description: '',
    amount: 0,
    priority: 'medium',
    status: 'pending',
    project_id: null as number | null   // ✅ IMPORTANT
  };

  projects: any[] = []; // pour dropdown

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.http.get<any[]>('http://127.0.0.1:8000/api/projects/')
      .subscribe({
        next: (data) => this.projects = data,
        error: (err) => console.error(err)
      });
  }

  createPR() {

    if (!this.pr.project_id) {
      alert("❌ Please select a valid project");
      return;
    }

    this.http.post('http://127.0.0.1:8000/api/purchase-requests/', this.pr)
      .subscribe({
        next: () => this.router.navigate(['/purchase-requests']),
        error: (err) => console.error(err)
      });
  }

  goBack() {
    this.router.navigate(['/operations']);
  }
}