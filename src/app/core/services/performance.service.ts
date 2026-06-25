import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PerformanceService {

  private apiUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  // Build authentication headers if token exists
  private getAuthHeaders() {
    const token = localStorage.getItem('token');

    if (!token) {
      return {};
    }

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  // Get performance ranking from backend
  getAllPerformance(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/api/performance/ranking`,
      this.getAuthHeaders()
    );
  }
}