import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  // =========================
  // FORM STATE
  // =========================
  email = '';
  password = '';

  // =========================
  // UI STATE
  // =========================
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  // =========================
  // LOGIN ACTION
  // =========================
  login(): void {

    if (!this.email || !this.password) {
      alert("Email and password required");
      return;
    }

    this.loading = true;

    this.authService.login({
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res: any) => {

        this.loading = false;

        const user = res.user;
        const token = res.access_token;

        if (!user || !token) {
          alert("Invalid server response");
          return;
        }

        // 💾 delegate storage to service (IMPORTANT CLEAN ARCH)
        this.authService.saveAuthData(token, user);

        // 🚀 redirect based on role
        this.redirectByRole(user.role);
      },

      error: (err) => {
        this.loading = false;

        console.error("LOGIN ERROR:", err);

        alert(err?.error?.detail || 'Invalid credentials');
      }
    });
  }

  // =========================
  // ROLE REDIRECTION LOGIC
  // =========================
  private redirectByRole(role: string): void {

    switch (role) {

      case 'admin':
        this.router.navigate(['/operations/admin']);
        break;

      case 'employee':
        this.router.navigate(['/operations/employee']);
        break;

      default:
        this.router.navigate(['/']);
        break;
    }
  }
}