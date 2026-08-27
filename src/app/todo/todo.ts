import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskFilter, TaskPriority, TodoTask } from '../models/todo-task.model';
import { TaskStorageService } from '../services/task-storage.service';

@Component({
  selector: 'app-todo',
  imports: [DatePipe, FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class TodoComponent {
  private readonly storage = inject(TaskStorageService);

  readonly tasks = signal<TodoTask[]>(this.storage.load());
  readonly selectedFilter = signal<TaskFilter>('all');
  readonly searchTerm = signal('');

  newTask = '';
  newPriority: TaskPriority = 'medium';
  newDueDate = '';
  editingTaskId: string | null = null;
  editingTitle = '';

  readonly filters: { label: string; value: TaskFilter }[] = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  readonly totalCount = computed(() => this.tasks().length);
  readonly completedCount = computed(() => this.tasks().filter((task) => task.completed).length);
  readonly activeCount = computed(() => this.totalCount() - this.completedCount());
  readonly completionRate = computed(() => {
    if (this.totalCount() === 0) {
      return 0;
    }

    return Math.round((this.completedCount() / this.totalCount()) * 100);
  });

  readonly filteredTasks = computed(() => {
    const normalizedSearch = this.searchTerm().trim().toLowerCase();

    return this.tasks().filter((task) => {
      const matchesFilter =
        this.selectedFilter() === 'all' ||
        (this.selectedFilter() === 'active' && !task.completed) ||
        (this.selectedFilter() === 'completed' && task.completed);
      const matchesSearch = task.title.toLowerCase().includes(normalizedSearch);

      return matchesFilter && matchesSearch;
    });
  });

  addTask(): void {
    const trimmedTask = this.newTask.trim();

    if (!trimmedTask) {
      return;
    }

    const task: TodoTask = {
      id: this.createId(),
      title: trimmedTask,
      completed: false,
      priority: this.newPriority,
      dueDate: this.newDueDate || null,
      createdAt: new Date().toISOString(),
    };

    this.updateTasks([task, ...this.tasks()]);
    this.newTask = '';
    this.newPriority = 'medium';
    this.newDueDate = '';
  }

  toggleTask(taskId: string): void {
    this.updateTasks(
      this.tasks().map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  deleteTask(taskId: string): void {
    this.updateTasks(this.tasks().filter((task) => task.id !== taskId));

    if (this.editingTaskId === taskId) {
      this.cancelEditing();
    }
  }

  startEditing(task: TodoTask): void {
    this.editingTaskId = task.id;
    this.editingTitle = task.title;
  }

  saveEditing(taskId: string): void {
    const trimmedTitle = this.editingTitle.trim();

    if (!trimmedTitle) {
      return;
    }

    this.updateTasks(
      this.tasks().map((task) => (task.id === taskId ? { ...task, title: trimmedTitle } : task)),
    );
    this.cancelEditing();
  }

  cancelEditing(): void {
    this.editingTaskId = null;
    this.editingTitle = '';
  }

  clearCompleted(): void {
    this.updateTasks(this.tasks().filter((task) => !task.completed));
  }

  setFilter(filter: TaskFilter): void {
    this.selectedFilter.set(filter);
  }

  setSearchTerm(term: string): void {
    this.searchTerm.set(term);
  }

  isOverdue(task: TodoTask): boolean {
    if (!task.dueDate || task.completed) {
      return false;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(`${task.dueDate}T00:00:00`);

    return dueDate < today;
  }

  private updateTasks(tasks: TodoTask[]): void {
    this.tasks.set(tasks);
    this.storage.save(tasks);
  }

  private createId(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
}
