import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Project } from '../../interfaces/project.interface';
import { Task } from '../../interfaces/task.interface';
import { CommonModule } from '@angular/common'
@Component({
  selector: 'app-delecte-project',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './delete-project.html',
  styleUrl: './delete-project.css'
})
export class DelecteProject {
  constructor(public _matDialogRef: MatDialogRef<DelecteProject>,
    @Inject(MAT_DIALOG_DATA) public projectId: number
    ){
       console.log("id:",this.projectId);
    }
  onCancelClick(): void {
    this._matDialogRef.close();
  }
  onConfirmClick():void{
    const localProjects = localStorage.getItem('projects');
    const localTasks = localStorage.getItem('tasks');
    /**
     * Se filtra el proyecto por ese ID.
     * Si existe se elimina y se actualiza local storage.
    */
    if (localProjects) {
      const updatedProjects = JSON.parse(localProjects).filter(
        (project: Project) => project.id !== this.projectId
      );

      localStorage.setItem('projects', JSON.stringify(updatedProjects));
    }
    /**
     * Se filtra las tareas asociadas al proyecto por borrar.
     * Si cuenta con almenos una se eliminan dichas tareas.
    */
    if(localTasks){
      const updatedTasks = JSON.parse(localTasks).filter(
        (task: Task) => task.userId !== this.projectId
      );
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    }
    this._matDialogRef.close(true);
  }
}
