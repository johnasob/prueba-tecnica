import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project } from '../interfaces/project.interface';
import { Task } from '../interfaces/task.interface';
import { environment } from '../../environments/enviroment';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private projectsUrl = environment.apiProjectsUrl;
  private tasksUrl = environment.apiTasksUrl;

  constructor(private http: HttpClient) {}

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(this.projectsUrl).pipe(
      catchError(error => {
        console.error('Error al obtener proyectos:', error);
        return throwError(() => error);
      })
    );
  }

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.tasksUrl).pipe(
      catchError(error => {
        console.error('Error al obtener tareas:', error);
        return throwError(() => error);
      })
    );
  }
}
