import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { Master } from '../services/master';
import { Authenticator } from '../services/authenticator.service';


@Component({
  selector: 'app-layout',
  imports: [RouterModule, RouterLink],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
/* Componente para manejar adecuadamente el navbar */
export class Layout {
  loggedUserName: string = '';

  constructor(private masterService: Master,private authenticator: Authenticator) {
    this.getLoggedData();
    this.masterService.onlogin.subscribe(res => {
      this.getLoggedData();
    })
  }

  getLoggedData(): void {
    this.loggedUserName = this.authenticator.getUsername() || '';
  }

  onLogoff() {
    this.authenticator.clearSession();
    window.location.reload();
  }

}
