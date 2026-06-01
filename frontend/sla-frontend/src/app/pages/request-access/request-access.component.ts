import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-request-access',

  standalone: true,

  imports: [CommonModule, FormsModule],

  templateUrl: './request-access.component.html',

  styleUrl: './request-access.component.scss',
})
export class RequestAccessComponent {
  nom = '';

  prenom = '';

  email = '';

  role = 'CLIENT';

  constructor(private http: HttpClient) {}

  requestAccess() {
    const request = {
      nom: this.nom,

      prenom: this.prenom,

      email: this.email,

      role: this.role,

      status: 'PENDING',
    };

    this.http.post('http://localhost:8080/users/request-access', request).subscribe({
      next: () => {
        alert('Access request submitted successfully');

        this.nom = '';

        this.prenom = '';

        this.email = '';

        this.role = 'CLIENT';
      },

      error: (err) => {
        console.error(err);

        alert('Request failed');
      },
    });
  }
}
