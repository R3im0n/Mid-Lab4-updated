import { Routes } from '@angular/router';
import { TaskFormComponent } from './task-form/task-form.component';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskFilterComponent } from './task-filter/task-filter.component';

export const routes: Routes = [
    {path: '', component: TaskFormComponent},
    {path:'task-list', component: TaskListComponent},
    {path:'task-filter', component: TaskFilterComponent}
];
