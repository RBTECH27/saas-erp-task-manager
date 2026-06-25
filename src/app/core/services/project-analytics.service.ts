import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProjectAnalyticsService {

  private apiUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  // Get project analytics data from backend
  getProjectAnalytics(): Observable<any> {
    return this.http.get(
      `${this.apiUrl}/api/analytics/projects`
    );
  }
}