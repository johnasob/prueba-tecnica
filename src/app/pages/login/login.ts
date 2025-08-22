import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Master } from '../../services/master';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginObj: any ={
    userName: ``,
    password: ``
  };

  router = inject(Router);
  masterService =inject(Master);

  onLogin() {
    if (this.loginObj.userName === 'Juan' && this.loginObj.password === '123') {
      localStorage.setItem("userAuth", JSON.stringify({ username: "Juan" }));
      this.router.navigateByUrl("/home");
      this.masterService.onlogin.next(true);
    } else {
      alert("Credencial incorrecta, intenta nuevamente");
    }
  }

}
