import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-create-user',

  standalone: true,

  imports: [FormsModule],

  templateUrl: './create-user.component.html',

  styleUrl: './create-user.component.scss',
})
export class CreateUserComponent {
  nom = '';

  prenom = '';

  email = '';

  password = '';

  role = 'CLIENT';

  constructor(private authService: AuthService) {}

  createUser() {
    const data = {
      nom: this.nom,

      prenom: this.prenom,

      email: this.email,

      password: this.password,

      role: this.role,
    };

    this.authService.register(data).subscribe({
      next: (response) => {
        console.log('USER CREATED', response);

        alert('Utilisateur créé avec succès');

        this.nom = '';

        this.prenom = '';

        this.email = '';

        this.password = '';

        this.role = 'CLIENT';
      },

      error: (err) => {
        console.error(err);

        alert('Erreur création utilisateur');
      },
    });
  }
}
