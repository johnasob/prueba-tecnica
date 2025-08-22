import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Tasks } from './tasks';

@NgModule({
  imports: [
    CommonModule,
    Tasks,
    RouterModule.forChild([
      {
        path: '',
        component: Tasks
      }
    ])
  ]
})
export class TasksModule {}
