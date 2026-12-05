import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { switchMap, tap } from 'rxjs';
import { AuthUser } from '../models/auth-user.model';

const TOKEN_KEY = 'coworkia_token';
export const API_URL = 'http://localhost:8080';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly _token = signal<string | null>(sessionStorage.getItem(TOKEN_KEY));

  readonly token = this._token.asReadonly();
  readonly isAuthenticated = computed(() => this._token() !== null);

  private readonly _user = signal<AuthUser | null>(null);

  readonly user = this._user.asReadonly();
  readonly isAdmin = computed(() => this._user()?.roles?.includes('ADMIN') ?? false);

  loadMe() {
    return this.http
      .get<AuthUser>(`${API_URL}/auth/user`)
      .pipe(tap((user) => this._user.set(user)));
  }

  login(username: string, password: string) {
    const headers = new HttpHeaders({ Authorization: this.basicHeader(username, password) });

    return this.http
      .post(`${API_URL}/auth/login`, null, { headers, responseType: 'text' })
      .pipe(
        tap((token) => this.setToken(token.trim())),
        switchMap(() => this.loadMe()),
      );
  }

  logout(): void {
    sessionStorage.removeItem(TOKEN_KEY);
    this._token.set(null);
    this._user.set(null);
    this.router.navigateByUrl('/login');
  }

  private setToken(token: string): void {
    sessionStorage.setItem(TOKEN_KEY, token);
    this._token.set(token);
  }

  private basicHeader(username: string, password: string): string {
    const bytes = new TextEncoder().encode(`${username}:${password}`);
    return `Basic ${btoa(String.fromCharCode(...bytes))}`;
  }
}