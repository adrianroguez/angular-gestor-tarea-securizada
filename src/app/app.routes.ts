import { Routes } from '@angular/router';
import { Tasks } from './pages/tasks/tasks';
import { NewTask } from './pages/new-task/new-task';
import { Login } from './pages/login/login.component';
import { authGuard } from './guards/auth.guard';

// Definicion de las rutas de la aplicacion
export const routes: Routes = [
    // Redireccion por defecto: si la ruta es vacia, redirige a /tareas
    { path: '', redirectTo: '/tareas', pathMatch: 'full' },

    // Ruta para el login
    { path: 'login', component: Login },

    // Ruta para listar tareas, protegida por authGuard
    { path: 'tareas', component: Tasks, canActivate: [authGuard] },

    // Ruta para crear nueva tarea, protegida por authGuard
    { path: 'nueva', component: NewTask, canActivate: [authGuard] }
];
