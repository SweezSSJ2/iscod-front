import { environment } from '../../environments/environment';
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Workspace, WorkspaceRequest } from '../models/workspace.model';

@Injectable({
  providedIn: 'root'
})
export class WorkspaceService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  private headers = new HttpHeaders({
    Authorization: 'Basic ' + btoa('admin:admin123')
  });

  createWorkspace(officeId: string, workspace: WorkspaceRequest): Observable<string> {
    return this.http.post<string>(
      `${this.apiUrl}/offices/${officeId}/workspaces`,
      workspace,
      { headers: this.headers }
    );
  }

  getAllWorkspacesByOffice(officeId: string): Observable<Workspace[]> {
    return this.http.get<Workspace[]>(
      `${this.apiUrl}/offices/${officeId}/workspaces`,
      { headers: this.headers }
    );
  }

  getWorkspaceById(id: string): Observable<Workspace> {
    return this.http.get<Workspace>(
      `${this.apiUrl}/workspaces/${id}`,
      { headers: this.headers }
    );
  }

  deleteWorkspace(id: string): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/workspaces/${id}`,
      { headers: this.headers }
    );
  }
}