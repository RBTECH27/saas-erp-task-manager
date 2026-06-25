import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskAnalyticsService {

  private readonly apiUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  // Get task analytics from backend
  getTaskAnalytics(): Observable<any> {
    return this.http.get(
      `${this.apiUrl}/api/analytics/tasks`
    );
  }
}