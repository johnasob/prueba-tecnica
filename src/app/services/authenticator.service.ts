import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
/* Simulacion con localstorage de un inicio de sesion simple */
export class Authenticator {
  private readonly key = 'userAuth';

  constructor(private router: Router) {}
  /* Metodo para validar si el usuario esta 'autenticado'  */
  hasSession(): boolean{
    return !!localStorage.getItem(this.key)
  }
  /* Metodo para extraer la data de la sesion iniciada */
  getSessionData() : any{
    const data = localStorage.getItem(this.key);
    return data? JSON.parse(data) : null;
  }
  /* Metodo para extraer el nombre de usuario */
  getUsername(): string | null {
    const session = this.getSessionData();
    return session?.username || null;
  }
  /* Metodo para cerrar sesion y limpiar la data */
  clearSession(): void {
    localStorage.clear();
    this.router.navigate([""]);
  }
}
