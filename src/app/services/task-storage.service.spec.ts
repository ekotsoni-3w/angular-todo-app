import { TestBed } from '@angular/core/testing';
import { TodoTask } from '../models/todo-task.model';
import { TaskStorageService } from './task-storage.service';

describe('TaskStorageService', () => {
  let service: TaskStorageService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(TaskStorageService);
  });

  it('should save and load valid tasks', () => {
    const tasks: TodoTask[] = [
      {
        id: 'task-1',
        title: 'Write unit tests',
        completed: false,
        priority: 'medium',
        dueDate: null,
        createdAt: '2026-08-26T09:00:00.000Z',
      },
    ];

    service.save(tasks);

    expect(service.load()).toEqual(tasks);
  });

  it('should return an empty list for invalid stored data', () => {
    localStorage.setItem('angular-todo-tasks', '{invalid json');

    expect(service.load()).toEqual([]);
  });
});
