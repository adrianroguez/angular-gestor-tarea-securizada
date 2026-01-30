import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  // Inyeccion de dependencias
  authService = inject(AuthService);
  private router = inject(Router);

  // Metodo para cerrar la sesion del usuario
  logout() {
    this.authService.logout(); // Limpia el token
    this.router.navigate(['/login']); // Redirige al login
  }
}
