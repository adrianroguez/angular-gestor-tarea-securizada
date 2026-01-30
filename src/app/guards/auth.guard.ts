import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

// Guardia funcional para proteger rutas
// Verifica si el usuario tiene permiso para acceder a una ruta
export const authGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    // Si esta logueado, permite el acceso
    if (authService.isLoggedIn()) {
        return true;
    }

    // Si no esta logueado, redirige al login
    router.navigate(['/login']);
    return false;
};
