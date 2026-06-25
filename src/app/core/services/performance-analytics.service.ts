import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PerformanceAnalyticsService {

  // Base API URL (backend entry point)
  private apiUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  /**
   * Fetch performance analytics data from backend
   */
  getPerformanceAnalytics(): Observable<any> {
    return this.http.get(`${this.apiUrl}/api/analytics/performance`);
  }
}