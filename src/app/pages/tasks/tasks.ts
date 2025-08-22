import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { ApiService } from '../../services/api.service';
import { Authenticator } from '../../services/authenticator.service';
import { Task } from '../../interfaces/task.interface';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { DeleteTask } from '../../modals/delete-task/delete-task';
import { Edit } from '../../modals/edit/edit';
import { Create } from '../../modals/create/create';
@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    MatIconModule,
    MatCheckboxModule,
    CommonModule,
  ],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks {
  tasks: Task[] = [];
  userId: number | null = null;
  title: string = '';
  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute,
    private matDialog: MatDialog,
    private authenticator: Authenticator,
  ) {}
  /**
   * Lista de proyectos que se muestran en la vista.
   * Cada proyecto contiene un ID, un título (nombre de usuario y compañia) y una descripción ( Frase de la compañia).
   * Estos datos son extraidos de la API de usuarios que se suministra en la prueba y se adapta para que muestre "proyectos".
   */
  ngOnInit(): void {
    const savedTitle = localStorage.getItem('projectTitle');
    this.title = savedTitle ? savedTitle : 'Título no disponible';
    /* Validacion de usuario autenticado */
    if (this.authenticator.hasSession()) {
      this.loadData();
    } else {
      this.authenticator.clearSession();
    }
  }

  loadData(): void {
    const localData = localStorage.getItem('tasks');
    const userIdParam = this.route.snapshot.paramMap.get('userId');
    if (userIdParam) {
      this.userId = Number(userIdParam);
      if (localData !== null) {
        let allTasks;
        try {
          allTasks = JSON.parse(localData);

        } catch (error) {
          this.refreshData();
          return;
        }
        if (Array.isArray(allTasks)) {
          const userTasks = allTasks
            .filter(task => task.userId === this.userId)
            .sort((a, b) => b.id - a.id);
          if (userTasks.length > 0) {
            this.tasks = userTasks;
          } else {
            this.refreshData();
          }
        } else {
          localStorage.removeItem('tasks');
          this.refreshData();
        }
      } else {
        this.refreshData();
      }
    }
  }


  private refreshData(): void {
    this.apiService.getTasks().subscribe({
      next: data => {
        this.tasks = data.filter(task => task.userId === this.userId);
        localStorage.setItem('tasks', JSON.stringify(data));
      },
      error: err => {
        alert('Ocurrio un error al traer las tareas, vuelva a intentarlo');
      }
    });
  }
  openModalCreate():void{
    this.matDialog.open(Create, {
      data: {typeCreation: false, userId:this.userId},
      width: 'auto',
      panelClass: 'modal-delete'
    }).afterClosed().subscribe(result => {
      if (result === true) {
        this.loadData();
      }
    });
  }
  openModalDeleteTask(id: number): void {
    this.matDialog.open(DeleteTask, {
      data: id,
      width: 'auto',
      panelClass: 'modal-delete'
    }).afterClosed().subscribe(result => {
      if (result === true) {
        this.loadData();
      }
    });
  }
  openModalEdit(id: number): void {
      this.matDialog.open(Edit, {
        data: {id,typeEdition: false},
        width: 'auto',
        panelClass: 'modal-edit'
      }).afterClosed().subscribe(result => {
        if (result === true) {
          this.loadData();
        }
      });
    }
}
