import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-operations',
  standalone: true,
  templateUrl: './admin-operations.component.html',
  styleUrls: ['./admin-operations.component.css']
})
export class AdminOperationsComponent implements OnInit {

  constructor(private router: Router) {}

  // =========================
  // INIT COMPONENT
  // =========================
  ngOnInit(): void {

    const role = localStorage.getItem('role');

    // Frontend guard (UX only)
    if (role !== 'admin') {
      this.router.navigate(['/operations/employee']);
      return;
    }
  }

  // =========================
  // NAVIGATION
  // =========================
  goTo(path: string): void {
    this.router.navigate([path]);
  }

  // =========================
  // LOGOUT
  // =========================
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');

    this.router.navigate(['/login']);
  }
}