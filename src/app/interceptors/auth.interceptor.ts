import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

// Interceptor funcional para la autenticacion
// Se ejecuta en cada peticion HTTP saliente
export const authInterceptor: HttpInterceptorFn = (req, next) => {
    // Inyectamos el servicio de autenticacion
    const authService = inject(AuthService);
    // Obtenemos el token actual
    const token = authService.getToken();

    // Si existe un token, clonamos la peticion para anadir la cabecera
    if (token) {
        const cloned = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}` // Anadimos el token Bearer
            }
        });
        // Pasamos la peticion clonada al siguiente manejador
        return next(cloned);
    }

    // Si no hay token, pasamos la peticion original
    return next(req);
};
