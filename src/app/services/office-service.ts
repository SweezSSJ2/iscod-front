import { environment } from '../../environments/environment';
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Office } from '../models/office.model';

@Injectable({
  providedIn: 'root'
})
export class OfficeService {

  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  getAllOffices(): Observable<Office[]> {
    return this.http.get<Office[]>(`${this.apiUrl}/offices`);
  }

  createOffice(office: { name: string; address: string }): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/admin/offices`, office);
  }

  deleteOffice(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/offices/${id}`);
  }

}
