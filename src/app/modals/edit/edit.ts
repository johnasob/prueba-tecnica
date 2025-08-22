import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { Task } from '../../interfaces/task.interface';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule,MatCheckboxModule],
  templateUrl: './edit.html',
  styleUrl: './edit.css'
})
export class Edit {
  id: number;
  typeEdition: boolean;
  form: FormGroup;
  tasks: Task[] = [];
  constructor(
    public _matDialogRef: MatDialogRef<Edit>,
    @Inject(MAT_DIALOG_DATA) public data: { id: number; typeEdition: boolean },
    private fb: FormBuilder
  ) {
    this.id = data.id;
    this.typeEdition = data.typeEdition;
    let itemEdit: any = null;
    /**
    * Trae data segun el item a editar.
    * Si typeEdition es 'true' se editara un proyecto, de lo contrario una tarea.
    */
    const requiredTextValidators = [Validators.required, Validators.pattern(/\S+/)];
    if (this.typeEdition) {
      const localProjects = localStorage.getItem('projects');
      if (localProjects) {
        const projects = JSON.parse(localProjects);
        itemEdit = projects.find((project: any) => project.id === this.id);
      }
      this.form = this.fb.group({
        title: [itemEdit?.name || '', requiredTextValidators],
        description: [itemEdit?.company?.catchPhrase || '', requiredTextValidators],
      });

    } else {
      const localTasks = localStorage.getItem('tasks');
      if (localTasks) {
        const tasks = JSON.parse(localTasks);
        itemEdit = tasks.find((task: any) => task.id === this.id);
      }

      this.form = this.fb.group({
        title: [itemEdit?.title || '', requiredTextValidators],
        state: [itemEdit?.completed ?? false, Validators.required],
      });
    }


  }
  onSubmit(): void {
    if (this.form.invalid) return;

    const formData = this.form.value;

    if (this.typeEdition) {
      /* Edicion de el proyecto seleccionado */
      const localProjects = localStorage.getItem('projects');
      if (localProjects) {
        const projects = JSON.parse(localProjects);
        const project = projects.find((p: any) => p.id === this.id);
        if (project) {
          project.name = formData.title;
          project.company.catchPhrase = formData.description;
          localStorage.setItem('projects', JSON.stringify(projects));
        }
      }
    } else {
      /* Edicion de la tarea seleccionada */
      const localTasks = localStorage.getItem('tasks');
      if (localTasks) {
        const tasks = JSON.parse(localTasks);
        const task = tasks.find((t: any) => t.id === this.id);
        if (task) {
          task.title = formData.title;
          task.completed = formData.state;
          localStorage.setItem('tasks', JSON.stringify(tasks));
        }
      }
    }
    this._matDialogRef.close(true);
  }
}

