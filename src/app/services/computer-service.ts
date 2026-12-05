import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Computer, ComputerRequest } from '../models/computer.model';

@Injectable({
  providedIn: 'root'
})
export class ComputerService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  getComputersByWorkspace(workspaceId: string): Observable<Computer[]> {
    return this.http.get<Computer[]>(`${this.apiUrl}/workspaces/${workspaceId}/computers`);
  }

  createComputer(computer: ComputerRequest): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/admin/computers`, computer);
  }

  deleteComputer(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/computers/${id}`);
  }
}
