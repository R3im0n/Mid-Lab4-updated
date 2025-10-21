import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TaskServiceService, Task } from '../TaskService/task-service.service';
import { FormsModule } from '@angular/forms';
import { TaskFilterComponent } from '../task-filter/task-filter.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule, TaskFilterComponent],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {
  tasks: Task[] = [];
  
  showCompleted: boolean = true;  
  showInProgress: boolean = true;
  showToDo: boolean = true; 

  constructor(private taskService: TaskServiceService) {
    this.tasks = this.taskService.getTasks();
  }

  
  get filteredTasks(): Task[] {
  return this.taskService.getFilteredTasks({
    showCompleted: this.showCompleted,
    showInProgress: this.showInProgress,
    showToDo: this.showToDo
  });
}

  
  get taskCount(): number {
    return this.filteredTasks.length;
  }

  get inProgressCount(): number {
    return this.filteredTasks.filter(task => task.status === 'in progress').length;
  }

  get completedCount(): number {
    return this.filteredTasks.filter(task => task.status === 'completed').length;
  }

  
  removeTask(index: number) {
    this.taskService.removeTask(index);
    this.tasks = this.taskService.getTasks();
  }

  
  toggleTaskStatus(index: number, event: Event): void {
  const isChecked = (event.target as HTMLInputElement).checked;

  if (isChecked) {
    this.taskService.checkTask(index); // Set to "completed"
  } else {
    this.taskService.uncheckTask(index); // Set to "in progress"
  }

  this.tasks = this.taskService.getTasks();
}

editingTaskId: string | null = null;
editName: string = '';

startEdit(task: Task) {
  this.editingTaskId = task.id;
  this.editName = task.name;
}

saveEdit(task: Task) {
  const index = this.tasks.findIndex(t => t.id === task.id);
  if (index === -1) return;

  this.taskService.updateTaskName(index, this.editName);
  this.editingTaskId = null;
  this.tasks = this.taskService.getTasks();
}

cancelEdit() {
  this.editingTaskId = null;
}

onFilterChanged(filter: { completed: boolean; inProgress: boolean; toDo: boolean }) {
  this.showCompleted = filter.completed;
  this.showInProgress = filter.inProgress;
  this.showToDo = filter.toDo;
}
}
