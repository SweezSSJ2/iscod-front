import { environment } from '../../environments/environment';
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Workspace, WorkspaceRequest } from '../models/workspace.model';

@Injectable({
  providedIn: 'root'
})
export class WorkspaceService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  getAllWorkspacesByOffice(officeId: string): Observable<Workspace[]> {
    return this.http.get<Workspace[]>(`${this.apiUrl}/offices/${officeId}/workspaces`);
  }

  getWorkspaceById(id: string): Observable<Workspace> {
    return this.http.get<Workspace>(`${this.apiUrl}/workspaces/${id}`);
  }

  createWorkspace(officeId: string, workspace: WorkspaceRequest): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/admin/offices/${officeId}/workspaces`, workspace);
  }

  deleteWorkspace(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/workspaces/${id}`);
  }
}
