import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './interceptors/auth.interceptor';

import { routes } from './app.routes';

// Configuracion global de la aplicacion
export const appConfig: ApplicationConfig = {
  providers: [
    // Proveedor para manejar errores globales del navegador
    provideBrowserGlobalErrorListeners(),

    // Proveedor de enrutamiento con las rutas definidas
    provideRouter(routes),

    // Proveedor de cliente HTTP con interceptores
    // authInterceptor anade el token a las peticiones
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};
