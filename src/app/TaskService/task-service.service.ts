export interface Task {
  id: string;
  name: string;
  status: 'in progress' | 'completed' | 'todo';
  createdAt: string;
}

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskServiceService {
  private tasks: Task[] = [];

  generateUniqueId(): string {
    return 'task-' + Date.now() + '-' + Math.random().toString(36).substring(2, 15);
  }

  addTask(task: Task) {
    const newTask = {
      ...task,  
      createdAt: new Date().toLocaleString() 
    };
    this.tasks.push(newTask);
  }

  getTasks(): Task[] {
    return this.tasks;
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1);
  }

  checkTask(index: number) {
  const task = this.tasks[index];
  if (task) {
    task.status = 'completed';
  }
}

  uncheckTask(index: number) {
  const task = this.tasks[index];
  if (task) {
    task.status = 'in progress';
  }
}

  getFilteredTasks(options: {
  showCompleted: boolean;
  showInProgress: boolean;
  showToDo: boolean;
}): Task[] {
  return this.tasks.filter(task =>
    (options.showCompleted && task.status === 'completed') ||
    (options.showInProgress && task.status === 'in progress') ||
    (options.showToDo && task.status === 'todo')
  );
}

updateTaskName(index: number, newName: string) {
  const task = this.tasks[index];
  if (task) {
    task.name = newName;
  }
}
}