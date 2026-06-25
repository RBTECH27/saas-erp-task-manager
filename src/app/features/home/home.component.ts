import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  constructor(
    private router: Router
  ) {}

  // =========================
  // NAVIGATION → LOGIN PAGE
  // =========================
  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  // =========================
  // NAVIGATION → REGISTER PAGE
  // =========================
  goToRegister(): void {
    this.router.navigate(['/register']);
  }

  // =========================
  // NAVIGATION → DASHBOARD
  // =========================
  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}