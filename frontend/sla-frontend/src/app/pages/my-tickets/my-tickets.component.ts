// my-tickets.component.ts
import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

export interface Ticket {
  id: number;
  title: string;
  clientName: string;
  clientAvatar?: string;
  description: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  slaStatus: 'BREACHED' | 'WARNING' | 'SAFE';
  slaPct: number;
  dueDate: Date;
  overdueTime?: string;
}

@Component({
  selector: 'app-my-tickets',
  standalone: true,
  imports: [CommonModule, FormsModule, DatePipe],
  templateUrl: './my-tickets.component.html',
  styleUrls: ['./my-tickets.component.scss'],
})
export class MyTicketsComponent implements OnInit {
  // ── Recherche ──────────────────────────────────────
  searchQuery = '';
  showNotif = false;

  // ── Dropdowns ─────────────────────────────────────
  openDropdown: string | null = null;
  openStatusMenu: number | null = null;

  // ── Filtres ────────────────────────────────────────
  selectedStatus = 'Tous les statuts';
  selectedPriority = 'Toutes les priorités';
  selectedSla = 'Tous les risques SLA';

  statusOptions = ['Tous les statuts', 'Ouvert', 'En cours', 'Résolu', 'Fermé'];
  priorityOptions = ['Toutes les priorités', 'critique', 'haute', 'moyenne', 'faible'];
  slaOptions = ['Tous les risques SLA', 'DÉPASSÉ', 'AVERTISSEMENT', 'SATISFAIT'];

  // ── Stats ──────────────────────────────────────────
  get breachedCount(): number {
    return this.allTickets.filter((t) => t.slaStatus === 'BREACHED').length;
  }
  get warningCount(): number {
    return this.allTickets.filter((t) => t.slaStatus === 'WARNING').length;
  }

  // ── Données ────────────────────────────────────────
  allTickets: Ticket[] = [
    {
      id: 1251,
      title: 'Panne serveur — Environnement de production hors ligne',
      clientName: 'TechCorp Solutions',
      description:
        'Panne totale du serveur de production affectant tous les utilisateurs. Services inaccessibles depuis 6h00. Escalade immédiate requise.',
      priority: 'critical',
      status: 'Open',
      slaStatus: 'BREACHED',
      slaPct: 100,
      dueDate: new Date('2026-05-21'),
      overdueTime: '1h 15m',
    },
    {
      id: 1245,
      title: 'Échec intermittent de la passerelle de paiement',
      clientName: 'ShopEasy Inc',
      description:
        'Le traitement des paiements échoue pour environ 30% des transactions. Les clients ne peuvent pas finaliser leurs achats.',
      priority: 'high',
      status: 'In Progress',
      slaStatus: 'WARNING',
      slaPct: 84,
      dueDate: new Date('2026-05-22'),
    },
    {
      id: 1240,
      title: 'Retard dans l\'envoi des notifications email',
      clientName: 'NotifyMe Corp',
      description:
        'Les notifications par email sont retardées de 2 à 3 heures. Les utilisateurs ne reçoivent pas les alertes en temps réel.',
      priority: 'medium',
      status: 'In Progress',
      slaStatus: 'SAFE',
      slaPct: 35,
      dueDate: new Date('2026-05-24'),
    },
  ];

  filteredTickets: Ticket[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  // ── Filtres ────────────────────────────────────────
  toggleDropdown(name: string): void {
    this.openDropdown = this.openDropdown === name ? null : name;
    this.openStatusMenu = null;
  }

  setStatus(value: string): void {
    this.selectedStatus = value;
    this.openDropdown = null;
    this.applyFilters();
  }

  setPriority(value: string): void {
    this.selectedPriority = value;
    this.openDropdown = null;
    this.applyFilters();
  }

  setSla(value: string): void {
    this.selectedSla = value;
    this.openDropdown = null;
    this.applyFilters();
  }

  applyFilters(): void {
    const statusMap: Record<string, string> = {
      'Ouvert': 'Open', 'En cours': 'In Progress', 'Résolu': 'Resolved', 'Fermé': 'Closed'
    };
    const priorityMap: Record<string, string> = {
      'critique': 'critical', 'haute': 'high', 'moyenne': 'medium', 'faible': 'low'
    };
    const slaMap: Record<string, string> = {
      'DÉPASSÉ': 'BREACHED', 'AVERTISSEMENT': 'WARNING', 'SATISFAIT': 'SAFE'
    };

    this.filteredTickets = this.allTickets.filter((t) => {
      const matchStatus = this.selectedStatus === 'Tous les statuts' ||
        t.status === (statusMap[this.selectedStatus] || this.selectedStatus);
      const matchPriority = this.selectedPriority === 'Toutes les priorités' ||
        t.priority === (priorityMap[this.selectedPriority] || this.selectedPriority);
      const matchSla = this.selectedSla === 'Tous les risques SLA' ||
        t.slaStatus === (slaMap[this.selectedSla] || this.selectedSla);
      const matchSearch =
        !this.searchQuery ||
        t.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        t.clientName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        String(t.id).includes(this.searchQuery);

      return matchStatus && matchPriority && matchSla && matchSearch;
    });
  }

  // ── Status menu ────────────────────────────────────
  toggleStatusMenu(ticketId: number, event: Event): void {
    event.stopPropagation();
    this.openStatusMenu = this.openStatusMenu === ticketId ? null : ticketId;
    this.openDropdown = null;
  }

  changeStatus(ticket: Ticket, status: 'Open' | 'In Progress' | 'Resolved' | 'Closed'): void {
    ticket.status = status;
    this.openStatusMenu = null;
    // Appel API : this.ticketService.updateStatus(ticket.id, status).subscribe()
  }

  // ── Actions ────────────────────────────────────────
  viewDetails(ticket: Ticket): void {
    this.router.navigate(['/agent/tickets', ticket.id]);
  }

  replyToClient(ticket: Ticket): void {
    this.router.navigate(['/agent/chat'], {
      queryParams: { ticketId: ticket.id },
    });
  }

  escalate(ticket: Ticket): void {
    // Appel API escalade
    console.log('Escalate ticket:', ticket.id);
  }

  markResolved(ticket: Ticket): void {
    ticket.status = 'Resolved';
    ticket.slaStatus = 'SAFE';
    this.applyFilters();
    // Appel API : this.ticketService.updateStatus(ticket.id, 'Resolved').subscribe()
  }

  // ── Helpers CSS ────────────────────────────────────
  getInitials(name: string): string {
    if (!name) return '?';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .substring(0, 2)
      .toUpperCase();
  }

  getPriorityClass(priority: string): string {
    return `priority-${priority}`;
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      Open: 'status-open',
      'In Progress': 'status-inprogress',
      Resolved: 'status-resolved',
      Closed: 'status-closed',
    };
    return map[status] || '';
  }

  getPriorityFr(priority: string): string {
    const map: Record<string, string> = {
      critical: 'Critique', high: 'Haute', medium: 'Moyenne', low: 'Faible',
    };
    return map[priority] || priority;
  }

  getStatusFr(status: string): string {
    const map: Record<string, string> = {
      Open: 'Ouvert', 'In Progress': 'En cours', Resolved: 'Résolu', Closed: 'Fermé',
    };
    return map[status] || status;
  }

  // ── Fermer dropdowns au clic extérieur ────────────
  @HostListener('document:click')
  onDocumentClick(): void {
    this.openDropdown = null;
    this.openStatusMenu = null;
  }
}
