import { Component ,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Project } from '../../interfaces/project.interface';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { DelecteProject } from '../../modals/delete-project/delete-project';
import { MatDialog } from '@angular/material/dialog';
import { Edit } from '../../modals/edit/edit';
import { Create } from '../../modals/create/create';
import { Authenticator } from '../../services/authenticator.service';
@Component({
  selector: 'app-projects',
  imports: [
    CommonModule,
    MatIconModule,
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit{
  projects: Project[] = [];
  constructor(private apiService: ApiService, private router: Router, private matDialog: MatDialog,private authenticator: Authenticator,) {}

  /**
   * Lista de proyectos que se muestran en la vista.
   * Cada proyecto contiene un ID, un título (nombre de usuario y compañia) y una descripción ( Frase de la compañia).
   * Estos datos son extraidos de la API de usuarios que se suministra en la prueba y se adapta para que muestre "proyectos".
   */
  ngOnInit(): void {
    /* Validacion de usuario autenticado */
    if (this.authenticator.hasSession()) {
      this.loadData();
    } else {
      this.authenticator.clearSession();
    }

  }
  loadData():void{
    const localData = localStorage.getItem('projects');
    if(localData !== null){
      this.projects = JSON.parse(localData);
      this.projects = this.projects.sort((a, b) => b.id - a.id);
    }else{
      this.apiService.getProjects().subscribe({
      next: data => {
        this.projects = data;
        localStorage.setItem('projects', JSON.stringify(data));
      },
      error: err => {
        alert('Sucedio un error al traer los datos, vuelva a intentarlo');
      }
    });
    }
  }
  refreshData(): void {
    this.apiService.getProjects().subscribe({
      next: data => {
        this.projects = data;
        localStorage.setItem('projects', JSON.stringify(data));
        window.location.reload();
      },
      error: err => {
        alert('Sucedio un error al traer los datos, vuelva a intentarlo');
      }
    });
  }

  onClickCard(userId: number, projectTitle: string): void {
    localStorage.setItem('projectTitle', projectTitle);
    this.router.navigate(['/tasks', userId]);
  }

  openModalCreate():void{
    this.matDialog.open(Create, {
      data: {typeCreation: true},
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
      data: {id,typeEdition: true},
      width: 'auto',
      panelClass: 'modal-edit'
    }).afterClosed().subscribe(result => {
      if (result === true) {
        this.loadData();
      }
    });
  }

    openModalDelete(projectId: number): void {
    this.matDialog.open(DelecteProject, {
      data: projectId,
      width: 'auto',
      panelClass: 'modal-delete'
    }).afterClosed().subscribe(result => {
      if (result === true) {
        this.loadData();
      }
    });
  }

}
