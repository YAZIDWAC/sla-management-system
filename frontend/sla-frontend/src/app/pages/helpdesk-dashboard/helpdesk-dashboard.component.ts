import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-helpdesk-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './helpdesk-dashboard.component.html',
  styleUrl: './helpdesk-dashboard.component.scss',
})
export class HelpdeskDashboardComponent {}
