import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common'
import { Task } from '../../interfaces/task.interface';
@Component({
  selector: 'app-delete-task',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './delete-task.html',
  styleUrl: '../delete-project/delete-project.css'
})
export class DeleteTask {
  constructor(public _matDialogRef: MatDialogRef<DeleteTask>,
    @Inject(MAT_DIALOG_DATA) public id: number
    ){
       console.log("id:",this.id);
    }
  onCancelClick(): void {
    this._matDialogRef.close();
  }
  onConfirmClick():void{
    const localTasks = localStorage.getItem('tasks');
    /**
     * Se filtra el proyecto por ese ID.
     * Si existe se elimina y se actualiza local storage.
    */
    if (localTasks) {
      const updatedTasks = JSON.parse(localTasks).filter(
        (task: Task) => task.id !== this.id
      );
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
    }
    this._matDialogRef.close(true);
  }
}
