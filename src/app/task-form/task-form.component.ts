import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TaskServiceService, Task } from '../TaskService/task-service.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  taskName: string = '';

  constructor(private taskService: TaskServiceService) {}

  submitTask() {
    if (this.taskName.trim()) {
    const newTask: Task = {
      name: this.taskName,
      status: 'in progress',
      id: this.taskService.generateUniqueId(),  
      createdAt: ''  
    };
    this.taskService.addTask(newTask); 
    this.taskName = '';  
  }
}
}