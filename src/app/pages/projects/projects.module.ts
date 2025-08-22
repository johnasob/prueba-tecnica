import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Projects } from './projects';
import { CommonModule } from '@angular/common';

@NgModule({
  imports: [
    CommonModule,
    Projects,
    RouterModule.forChild([
      {
        path: '',
        component: Projects
      }
    ])
  ]
})
export class ProjectsModule {}
