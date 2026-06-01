// agent-dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agent-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './agent-dashboard.component.html',
  styleUrl: './agent-dashboard.component.scss',
})
export class AgentDashboardComponent implements OnInit {
  // Infos agent (à récupérer depuis AuthService)
  agentName = 'Sarah Chen';
  agentRole = 'AGENT';
  agentInitials = 'SC';

  // Stats sidebar badges (à récupérer depuis l'API)
  openTickets = 9;
  slaViolations = 2;
  unreadMessages = 3;

  ngOnInit(): void {
    // Charger les stats depuis les services
    // this.loadStats();
  }
}
