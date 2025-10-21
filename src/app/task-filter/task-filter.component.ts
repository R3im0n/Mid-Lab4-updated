import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-filter',
  standalone: true,
  imports: [FormsModule, RouterModule, CommonModule],
  templateUrl: './task-filter.component.html',
  styleUrls: ['./task-filter.component.css']
})
export class TaskFilterComponent {
  @Output() filterChanged = new EventEmitter<{ completed: boolean, inProgress: boolean, toDo: boolean }>();

  showCompleted: boolean = true;
  showInProgress: boolean = true;
  showToDo: boolean = true;
  filterMode: 'all' | 'completed' | 'inProgress' = 'all';

  setFilter(mode: 'all' | 'completed' | 'inProgress') {
    this.filterMode = mode;
    this.onFilterChange();
  }

  onFilterChange() {
    switch (this.filterMode) {
      case 'all':
        this.showCompleted = true;
        this.showInProgress = true;
        this.showToDo = true; 
        break;
      case 'completed':
        this.showCompleted = true;
        this.showInProgress = false;
        this.showToDo = false;
        break;
      case 'inProgress':
        this.showCompleted = false;
        this.showInProgress = true;
        this.showToDo = false;
        break;
    }

    this.filterChanged.emit({
      completed: this.showCompleted,
      inProgress: this.showInProgress,
      toDo: this.showToDo
    });
  }
}

