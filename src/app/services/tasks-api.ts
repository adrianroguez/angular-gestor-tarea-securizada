import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { ApiTask, fromApiTask, toApiNewTask } from './task-mapper';
import { NewTask, Task } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TasksApi {
  // Url base para las peticiones a la API
  private baseUrl = `${environment.apiBaseUrl}/tasks`;

  constructor(private http: HttpClient) { }

  // Obtiene la lista de todas las tareas
  list(): Observable<Task[]> {
    return this.http.get<ApiTask[]>(this.baseUrl).pipe(
      map(array => array.map(fromApiTask)),
      catchError((err) => {
        // En caso de error, lo mostramos en consola y lanzamos una excepcion
        console.error(err);
        return throwError(() => new Error('No se pudo conectar con la Api de tareas.'));
      })
    )
  }

  // Obtiene una tarea especifica por su ID
  getById(id: number): Observable<Task> {
    return this.http.get<ApiTask>(`${this.baseUrl}/${id}`).pipe(
      map(fromApiTask),
      catchError(() => throwError(() => new Error('No se pudo obtener la tarea.')))
    )
  }

  // Crea una nueva tarea enviando los datos a la API
  create(data: NewTask): Observable<Task> {
    return this.http.post<ApiTask>(this.baseUrl, toApiNewTask(data)).pipe(
      map(fromApiTask),
      catchError(() => throwError(() => new Error('No se pudo crear la tarea.')))
    )
  }


  // Actualiza una tarea existente
  update(id: number, data: NewTask): Observable<Task> {
    return this.http.put<ApiTask>(`${this.baseUrl}/${id}`, toApiNewTask(data)).pipe(
      map(fromApiTask),
      catchError(() => throwError(() => new Error('No se pudo actualizar la tarea')))
    );
  }

  // Elimina una tarea por su ID
  remove(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`).pipe(
      catchError(() => throwError(() => new Error('No se puede eliminar la tarea')))
    )
  }
}
