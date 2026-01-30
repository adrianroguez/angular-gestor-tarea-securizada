import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TasksApi } from '../../services/tasks-api';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  // Inyeccion de dependencias
  private fb = inject(FormBuilder);
  private tasks = inject(TasksApi);
  private router = inject(Router);

  // Definicion del formulario reactivo con validaciones
  form = this.fb.nonNullable.group({
    title: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(3)]),
    description: this.fb.nonNullable.control(''),
    completed: this.fb.nonNullable.control(false),
  });

  // Metodo para guardar la tarea
  save() {
    // Si el formulario es invalido, marcamos los campos como tocados
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // Enviamos los datos al servicio
    this.tasks.create(this.form.getRawValue()).subscribe({
      next: () => {
        // Redirigimos a la lista de tareas al finalizar
        this.router.navigateByUrl('/');
      },
      error: (err) => {
        // Manejo de errores
        console.error('Error creating task:', err);
      }
    });
  }

  // Cancela la operacion y vuelve al inicio
  cancel() {
    this.router.navigateByUrl('/');
  }
}