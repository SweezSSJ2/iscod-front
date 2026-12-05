import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Booking, BookingRequest } from '../models/booking.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  book(request: BookingRequest): Observable<Booking[]> {
    return this.http.post<Booking[]>(`${this.apiUrl}/bookings`, request);
  }

  getBookedDates(computerId: string, from: string): Observable<string[]> {
    const params = new HttpParams().set('from', from);
    return this.http.get<string[]>(`${this.apiUrl}/computers/${computerId}/bookings`, { params });
  }
}