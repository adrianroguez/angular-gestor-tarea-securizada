import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';
import { TasksApi } from '../../services/tasks-api';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  tasks: Task[] = [];
  errorMsg: string | null = null;
  loading = false;

  constructor(public api: TasksApi, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;
    this.errorMsg = null;

    // Llama al servicio para obtener las tareas
    this.api.list().subscribe({
      next: data => {
        this.tasks = data;
        this.loading = false;
        // Forzamos la deteccion de cambios para actualizar la vista
        this.cdr.detectChanges();
      },
      error: (e: Error) => {
        this.tasks = [];
        this.errorMsg = e.message;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  remove(id: number) {
    this.errorMsg = null;

    this.api.remove(id).subscribe({
      next: () => this.load(),
      error: (e: Error) => this.errorMsg = e.message
    });
  }
}
