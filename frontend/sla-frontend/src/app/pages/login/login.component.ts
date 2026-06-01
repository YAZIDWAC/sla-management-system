import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',

  standalone: true,

  imports: [FormsModule, RouterModule],

  templateUrl: './login.component.html',

  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  email = '';

  password = '';

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  onLogin() {
    const request = {
      email: this.email,
      password: this.password,
    };

    this.authService.login(request).subscribe({
      next: (response: any) => {
        console.log('LOGIN SUCCESS', response);

        localStorage.setItem('token', response.token);

        localStorage.setItem('role', response.role);

        localStorage.setItem('nom', response.nom);

        localStorage.setItem('prenom', response.prenom);

        localStorage.setItem('email', response.email);

        alert('Connexion réussie');

        if (response.role === 'ADMIN') {
          this.router.navigate(['/admin']);
        } else if (response.role === 'CLIENT') {
          this.router.navigate(['/client/dashboard']);
        } else if (response.role === 'AGENT') {
          this.router.navigate(['/agent/dashboard']);
        } else if (response.role === 'HELP_DESK') {
          this.router.navigate(['/helpdesk/dashboard']);
        }
      },

      error: (error) => {
        console.error(error);

        alert('Email ou mot de passe incorrect');
      },
    });
  }
}
