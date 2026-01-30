import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})
export class Login {
    // Formulario reactivo para capturar los datos
    loginForm: FormGroup;
    // Variable para almacenar mensajes de error
    error: string = '';

    constructor(
        private fb: FormBuilder, // Constructor de formularios
        private authService: AuthService, // Servicio de autenticacion
        private router: Router // Servicio de navegacion
    ) {
        // Inicializacion del formulario con validaciones
        this.loginForm = this.fb.group({
            username: ['', Validators.required], // Campo usuario requerido
            password: ['', Validators.required] // Campo contrasenia requerido
        });
    }

    // Metodo que se ejecuta al enviar el formulario
    onSubmit() {
        if (this.loginForm.valid) {
            // Limpiamos errores previos
            this.error = '';
            const { username, password } = this.loginForm.value;

            // Llamamos al servicio de login
            this.authService.login({ username, password }).subscribe({
                next: () => {
                    // Si es correcto, navegamos a la lista de tareas
                    this.router.navigate(['/tareas']);
                },
                error: () => {
                    // Si falla, mostramos mensaje de error
                    this.error = 'Usuario o contrasenia incorrectos';
                }
            });
        }
    }
}
