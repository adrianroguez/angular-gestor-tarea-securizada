import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { LoginRequest, LoginResponse } from '../models/auth.model';
import { Observable, tap } from 'rxjs';

// Servicio de autenticacion
// Gestiona el login, logout y el almacenamiento del token
@Injectable({
    providedIn: 'root'
})
export class AuthService {
    // URL base para las peticiones de autenticacion
    private apiUrl = `${environment.apiBaseUrl}/auth`;
    // Clave para guardar el token en el local storage
    private tokenKey = 'auth_token';

    constructor(private http: HttpClient) { }

    // Metodo para realizar el login
    // Envia las credenciales al servidor y guarda el token si es exitoso
    login(credentials: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
            // tap permite realizar efectos secundarios (guardar token) sin modificar el flujo
            tap(response => this.setToken(response.token))
        );
    }

    // Metodo para cerrar sesion
    // Elimina el token del almacenamiento local
    logout(): void {
        localStorage.removeItem(this.tokenKey);
    }

    // Metodo para obtener el token actual
    // Retorna el token o null si no existe
    getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }

    // Metodo para verificar si el usuario envio logueado
    // Retorna true si existe un token
    isLoggedIn(): boolean {
        return !!this.getToken();
    }

    // Metodo privado para guardar el token
    private setToken(token: string): void {
        localStorage.setItem(this.tokenKey, token);
    }
}
