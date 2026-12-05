import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  styles: ['.login-panel { max-width: 24rem; }'],
  template: `
    <div class="card panel shadow-sm p-4 mx-auto mt-5 login-panel">

      <h1 class="h4 mb-1 text-center">Connexion</h1>
      <p class="text-body-secondary text-center mb-4">Accédez à la réservation de postes.</p>

      <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <div class="mb-3">
          <label for="username" class="form-label">Identifiant</label>
          <input id="username" type="text" class="form-control"
                 formControlName="username" autocomplete="username" />
        </div>

        <div class="mb-3">
          <label for="password" class="form-label">Mot de passe</label>
          <input id="password" type="password" class="form-control"
                 formControlName="password" autocomplete="current-password" />
        </div>

        @if (error()) {
          <div class="alert alert-danger" role="alert">{{ error() }}</div>
        }

        <button type="submit" class="btn btn-primary w-100"
                [disabled]="form.invalid || loading()">
          @if (loading()) {
            <span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
            Connexion...
          } @else {
            Se connecter
          }
        </button>
      </form>

    </div>
  `,
})
export class LoginPage {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly form = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  submit(): void {
    if (this.form.invalid) return;

    this.loading.set(true);
    this.error.set(null);

    const { username, password } = this.form.getRawValue();
    this.auth.login(username, password).subscribe({
      next: () => this.router.navigateByUrl('/offices'),
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        this.error.set(
          err.status === 401
            ? 'Identifiant ou mot de passe incorrect.'
            : 'Le serveur est injoignable. Réessaie plus tard.',
        );
      },
    });
  }
}