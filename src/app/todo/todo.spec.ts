import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TodoTask } from '../models/todo-task.model';
import { TaskStorageService } from '../services/task-storage.service';
import { TodoComponent } from './todo';

describe('TodoComponent', () => {
  let component: TodoComponent;
  let fixture: ComponentFixture<TodoComponent>;
  let storage: {
    load: ReturnType<typeof vi.fn<() => TodoTask[]>>;
    save: ReturnType<typeof vi.fn<(tasks: TodoTask[]) => void>>;
  };

  beforeEach(async () => {
    storage = {
      load: vi.fn(() => []),
      save: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [TodoComponent],
      providers: [{ provide: TaskStorageService, useValue: storage }],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add a trimmed task and persist it', () => {
    component.newTask = '  Finish the README  ';
    component.newPriority = 'high';
    component.newDueDate = '2026-09-01';

    component.addTask();

    expect(component.tasks()).toHaveLength(1);
    expect(component.tasks()[0]).toMatchObject({
      title: 'Finish the README',
      priority: 'high',
      dueDate: '2026-09-01',
      completed: false,
    });
    expect(storage.save).toHaveBeenCalledOnce();
  });

  it('should not add an empty task', () => {
    component.newTask = '   ';

    component.addTask();

    expect(component.tasks()).toHaveLength(0);
    expect(storage.save).not.toHaveBeenCalled();
  });

  it('should toggle and remove a task', () => {
    component.newTask = 'Test the application';
    component.addTask();
    const taskId = component.tasks()[0].id;

    component.toggleTask(taskId);
    expect(component.tasks()[0].completed).toBe(true);

    component.deleteTask(taskId);
    expect(component.tasks()).toHaveLength(0);
  });
});
