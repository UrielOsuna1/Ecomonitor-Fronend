import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { routes } from './app.routes';

// interceptor
import { authInterceptor } from './core/Interceptors/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),

    // rutas
    provideRouter(routes),

    // charts
    provideCharts(withDefaultRegisterables()),

    // http client con interceptor
    provideHttpClient(
      withFetch(),
      withInterceptors([authInterceptor])
    ),
  ]
};