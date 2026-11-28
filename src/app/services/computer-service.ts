import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Computer, ComputerRequest } from '../models/computer.model';

@Injectable({
  providedIn: 'root'
})
export class ComputerService {

  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  private headers = new HttpHeaders({
    Authorization: 'Basic ' + btoa('admin:admin123')
  });

  getComputersByWorkspace(workspaceId: string): Observable<Computer[]> {
    return this.http.get<Computer[]>(
      `${this.apiUrl}/workspaces/${workspaceId}/computers`,
      { headers: this.headers }
    );
  }

  createComputer(computer: ComputerRequest): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/computers`, computer, {
      headers: this.headers
    });
  }

  deleteComputer(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/computers/${id}`, {
      headers: this.headers
    });
  }
}