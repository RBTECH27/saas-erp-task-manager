import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private readonly apiUrl = 'http://127.0.0.1:8000/api/projects';

  constructor(private http: HttpClient) {}

  // Retrieve all projects
  getProjects(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Create a new project
  createProject(project: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, project);
  }

  // Update an existing project by ID
  updateProject(id: number, project: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, project);
  }

  // Delete a project by ID
  deleteProject(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}