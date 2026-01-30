import { Task, NewTask } from "../models/task.model";

export interface ApiTask {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
}

export type ApiNewTask = Omit<ApiTask, 'id'>;

// Mapea la tarea que viene de la API al modelo de la aplicacion
export function fromApiTask(a: ApiTask): Task {
  return { ...a };
}

// Mapea la nueva tarea del modelo de la aplicacion al formato de la API
export function toApiNewTask(t: NewTask): ApiNewTask {
  return { ...t };
}