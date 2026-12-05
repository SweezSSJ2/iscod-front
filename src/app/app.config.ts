import { ApplicationConfig, inject, provideAppInitializer } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { authInterceptor } from './services/auth-interceptor';
import { AuthService } from './services/auth-service';

import { routes } from './app.routes';
import { catchError, firstValueFrom, of } from 'rxjs';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAppInitializer(() => {
      const auth = inject(AuthService);
      return auth.isAuthenticated()
        ? firstValueFrom(auth.loadMe().pipe(catchError(() => of(null))))
        : Promise.resolve();
    }),
  ],
};
