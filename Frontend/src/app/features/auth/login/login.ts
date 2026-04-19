import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  email: string = '';
  password: string = '';
  loading: boolean = false;

  constructor(private router: Router, private authService: AuthService) {}

  login() {
    if (!this.email || !this.password) {
      alert("Por favor, llena todos los campos");
      return;
    }

    this.loading = true;

    const credentials = {
      email: this.email,
      password: this.password
    };

    this.authService.login(credentials).subscribe({
      next: (res: any) => {
        //  usar el service (mejor práctica)
        this.authService.saveToken(res.token);
        this.authService.saveUser(res);

        this.router.navigate(['/dashboard']);
      },
      error: (err: any) => {
        console.error(err);
        alert(err.error?.message || "Credenciales incorrectas");
        this.loading = false;
      }
    });
  }

  goRegister() {
    this.router.navigate(['/register']);
  }
}