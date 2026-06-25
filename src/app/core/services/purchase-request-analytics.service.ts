import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PurchaseRequestAnalyticsService {

  private readonly apiUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  // Get purchase request analytics from backend
  getPRAnalytics(): Observable<any> {
    return this.http.get(
      `${this.apiUrl}/api/analytics/purchase-requests`
    );
  }
}