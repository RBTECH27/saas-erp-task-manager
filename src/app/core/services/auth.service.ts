import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // Base URL for authentication API
  private apiUrl = 'http://127.0.0.1:8000/api/auth';

  constructor(private http: HttpClient) {}

  // =========================
  // AUTHENTICATION
  // =========================

  /**
   * Sends login request to backend
   */
  login(data: any) {
    return this.http.post(`${this.apiUrl}/login`, data);
  }

  // =========================
  // SESSION MANAGEMENT
  // =========================

  /**
   * Stores authentication data in localStorage
   */
  saveAuthData(token: string, user: any) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('role', user.role);
  }

  /**
   * Retrieves JWT token
   */
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  /**
   * Retrieves current user
   */
  getUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  /**
   * Retrieves user role
   */
  getRole(): string | null {
    return localStorage.getItem('role');
  }

  // =========================
  // ROLE MANAGEMENT
  // =========================

  /**
   * Check if user is admin
   */
  isAdmin(): boolean {
    return this.getRole() === 'admin';
  }

  /**
   * Check if user is employee
   */
  isEmployee(): boolean {
    return this.getRole() === 'employee';
  }

  // =========================
  // LOGOUT
  // =========================

  /**
   * Clears authentication session
   */
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
  }
}