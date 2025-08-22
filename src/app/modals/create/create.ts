import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Task } from '../../interfaces/task.interface';
import { Project } from '../../interfaces/project.interface';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,MatCheckboxModule],
  templateUrl: './create.html',
  styleUrl: '../edit/edit.css'
})
export class Create {
  typeCreation:boolean;
  form: FormGroup;
  userId: number | null = null;
  constructor(public _matDialogRef: MatDialogRef<Create>,
    @Inject(MAT_DIALOG_DATA) public data:{ typeCreation: boolean, userId:number},
    private fb: FormBuilder
    ){
      this.typeCreation = data.typeCreation;
      if(data.userId){
        this.userId = data.userId;
      }
      console.log("id:",this.typeCreation);
      const requiredTextValidators = [Validators.required, Validators.pattern(/\S+/)];
      if (this.typeCreation) {
        this.form = this.fb.group({
          title: ['', requiredTextValidators],
          description: ['', requiredTextValidators],
        });
      } else {
        this.form = this.fb.group({
          title: ['', requiredTextValidators],
          state: [false, Validators.required],
        });
      }
      console.log("creacion:",this.typeCreation)
    }
  onSubmit(): void {
    if (this.form.invalid) return;
    const formData = this.form.value;

    if (this.typeCreation) {
      const localProjects = localStorage.getItem('projects');
      const projects: any[] = localProjects ? JSON.parse(localProjects) : [];
      const newId = projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1;
      const newProject = {
        id: newId,
        name: formData.title,
        company: { catchPhrase: formData.description }
      };

      projects.push(newProject);
      localStorage.setItem('projects', JSON.stringify(projects));
    } else {
      const localTasks = localStorage.getItem('tasks');
      const tasks: any[] = localTasks ? JSON.parse(localTasks) : [];
      const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
      const newTask = {
        id: newId,
        userId: this.userId,
        title: formData.title,
        completed: formData.state
      };

      tasks.push(newTask);
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    this._matDialogRef.close(true);
  }
}
