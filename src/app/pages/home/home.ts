import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Authenticator } from '../../services/authenticator.service';
@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  constructor(private router: Router,private authenticator: Authenticator) {}

  ngOnInit(): void {
    /* Validacion de usuario autenticado */
    if (!this.authenticator.hasSession()) {
      this.authenticator.clearSession();
      this.router.navigate(['']);
    }

  }
  goToProyectos() {
    this.router.navigate(['/proyectos']);
  }
}
