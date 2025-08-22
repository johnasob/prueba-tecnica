import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Home } from './home';

@NgModule({
  imports: [
    CommonModule,
    Home,
    RouterModule.forChild([
      {
        path: '',
        component: Home
      }
    ])
  ]
})
export class HomeModule {}
