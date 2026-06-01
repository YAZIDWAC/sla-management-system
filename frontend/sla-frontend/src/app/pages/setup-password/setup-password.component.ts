import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-setup-password',

  standalone: true,

  imports: [CommonModule, FormsModule],

  templateUrl: './setup-password.component.html',

  styleUrl: './setup-password.component.scss',
})
export class SetupPasswordComponent {
  password = '';

  confirmPassword = '';

  token = '';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParams['token'];
  }

  setupPassword() {
    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    // ✅ Token ET password dans le BODY — jamais dans l'URL
    this.http.post(
      'http://localhost:8081/auth/setup-password',
      {
        token: this.token,
        password: this.password
      },
      {
        responseType: 'text'
      }
    ).subscribe({
      next: (response) => {

        console.log(response);

        alert('Password created successfully');

      },

      error: (err) => {

        console.error(err);

        alert('Error while creating password');

      }
    });
  }
}
