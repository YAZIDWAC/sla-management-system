import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-agent-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './agent-home.component.html',
  styleUrl: './agent-home.component.scss',
})
export class AgentHomeComponent {

  // KPI cards
  stats = [
    { icon: 'fa-solid fa-ticket',             value: '9',    label: 'Total Assignés',      sub: 'Charge active',          color: 'blue',   dot: true  },
    { icon: 'fa-solid fa-triangle-exclamation', value: '3',  label: 'Tickets Ouverts',     sub: '+1 depuis hier',         color: 'orange', dot: false },
    { icon: 'fa-solid fa-bolt',               value: '4',    label: 'En cours',            sub: 'En traitement',          color: 'purple', dot: false },
    { icon: 'fa-regular fa-circle-check',     value: '2',    label: 'Résolus aujourd\'hui', sub: '8 cette semaine',       color: 'green',  dot: false },
    { icon: 'fa-regular fa-clock',            value: '87%',  label: 'Conformité SLA',      sub: '-3% vs semaine dernière',color: 'teal',   dot: false },
    { icon: 'fa-solid fa-arrow-trend-up',     value: '3.8h', label: 'Résolution Moy.',     sub: 'Objectif : 4h',          color: 'indigo', dot: false },
  ];

  // Bar chart data (Received / Resolved)
  barData = [
    { day: 'Lun', received: 6, resolved: 5 },
    { day: 'Mar', received: 5, resolved: 4 },
    { day: 'Mer', received: 8, resolved: 7 },
    { day: 'Jeu', received: 4, resolved: 6 },
    { day: 'Ven', received: 7, resolved: 6 },
    { day: 'Sam', received: 2, resolved: 1 },
    { day: 'Dim', received: 1, resolved: 1 },
  ];

  maxBar = 8;

  // Urgent tickets
  urgentTickets = [
    {
      id: '#1251', priority: 'critique', priorityClass: 'critical',
      title: 'Panne serveur — Environnement de production',
      client: 'TechCorp Solutions',
      slaStatus: 'DÉPASSÉ', slaClass: 'breached',
      elapsed: '1h 15m', slaPct: 100
    },
    {
      id: '#1247', priority: 'critique', priorityClass: 'critical',
      title: 'Impossible de se connecter — erreur d\'authentification',
      client: 'InnovateTech Inc',
      slaStatus: 'DÉPASSÉ', slaClass: 'breached',
      elapsed: '2h 30m', slaPct: 100
    },
    {
      id: '#1255', priority: 'haute', priorityClass: 'high',
      title: 'Performance base de données dégradée',
      client: 'Global Systems',
      slaStatus: 'AVERTISSEMENT', slaClass: 'warning',
      elapsed: '45m', slaPct: 82
    },
  ];

  // Recent activity
  activities = [
    { type: 'Réponse', typeClass: 'reply',  text: 'Répondu à TechCorp Solutions sur #1251', time: '10:42' },
    { type: 'Statut',  typeClass: 'status', text: 'Statut mis à jour : #1244 → En cours',   time: '10:15' },
    { type: 'Nouveau', typeClass: 'new',    text: 'Ticket #1257 assigné à vous',             time: '9:58'  },
    { type: 'Résolu',  typeClass: 'done',   text: 'Ticket #1249 marqué comme Résolu',        time: '9:30'  },
    { type: 'SLA',     typeClass: 'sla',    text: 'Alerte SLA déclenchée pour #1255',        time: '8:55'  },
  ];

  getSlaFill(pct: number): string {
    if (pct >= 75) return 'fill--green';
    if (pct >= 50) return 'fill--orange';
    return 'fill--red';
  }

  getSlaColor(pct: number): string {
    if (pct >= 75) return 'pct--green';
    if (pct >= 50) return 'pct--orange';
    return 'pct--red';
  }
}
