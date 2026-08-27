import { Injectable } from '@angular/core';
import { TodoTask } from '../models/todo-task.model';

@Injectable({ providedIn: 'root' })
export class TaskStorageService {
  private readonly storageKey = 'angular-todo-tasks';

  load(): TodoTask[] {
    try {
      const storedTasks = localStorage.getItem(this.storageKey);

      if (!storedTasks) {
        return [];
      }

      const parsedTasks: unknown = JSON.parse(storedTasks);

      if (!Array.isArray(parsedTasks)) {
        return [];
      }

      return parsedTasks.filter(this.isValidTask);
    } catch {
      return [];
    }
  }

  save(tasks: TodoTask[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(tasks));
    } catch {
      // The app remains usable when browser storage is unavailable.
    }
  }

  private readonly isValidTask = (value: unknown): value is TodoTask => {
    if (!value || typeof value !== 'object') {
      return false;
    }

    const task = value as Partial<TodoTask>;

    return (
      typeof task.id === 'string' &&
      typeof task.title === 'string' &&
      typeof task.completed === 'boolean' &&
      (task.priority === 'low' || task.priority === 'medium' || task.priority === 'high') &&
      (task.dueDate === null || typeof task.dueDate === 'string') &&
      typeof task.createdAt === 'string'
    );
  };
}
