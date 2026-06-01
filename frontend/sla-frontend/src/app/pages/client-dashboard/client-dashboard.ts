import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './client-dashboard.html',
  styleUrl: './client-dashboard.scss',
})
export class ClientDashboard implements OnInit {
  // ─────────────────────────────────────────
  // SEARCH
  // ─────────────────────────────────────────

  searchQuery = '';

  // ─────────────────────────────────────────
  // NOTIFICATIONS
  // ─────────────────────────────────────────

  showNotif = false;
  unreadCount = 2;

  // ─────────────────────────────────────────
  // CURRENT USER
  // ─────────────────────────────────────────

  currentUser = {
    name: '',
    role: '',
    email: '',
    avatar: '',
  };

  // ─────────────────────────────────────────
  // FILTERS
  // ─────────────────────────────────────────

  activeStatus = 'ALL';
  activePriority = 'ALL';

  statusFilters = [
    { label: 'Tous les statuts', value: 'ALL' },
    { label: 'Ouvert', value: 'OPEN' },
    { label: 'En cours', value: 'IN_PROGRESS' },
    { label: 'Résolu', value: 'RESOLVED' },
    { label: 'Fermé', value: 'CLOSED' },
  ];

  priorityFilters = [
    { label: 'Toutes les priorités', value: 'ALL' },
    { label: 'Haute', value: 'HIGH' },
    { label: 'Moyenne', value: 'MEDIUM' },
    { label: 'Faible', value: 'LOW' },
  ];

  // ─────────────────────────────────────────
  // MODAL
  // ─────────────────────────────────────────

  showCreateModal = false;

  newTicket = {
    title: '',
    priority: '',
    category: '',
    description: '',
  };

  // ─────────────────────────────────────────
  // TICKETS
  // ─────────────────────────────────────────

  tickets = [
    {
      id: 1247,
      status: 'OPEN',
      priority: 'HIGH',
      title: 'Unable to login dashboard',
      createdAt: new Date(),
      slaPercent: 45,
      assignee: 'John Doe',
      assigneeAvatar: 'https://i.pravatar.cc/150?img=11',
    },

    {
      id: 1246,
      status: 'IN_PROGRESS',
      priority: 'HIGH',
      title: 'Payment processing issue',
      createdAt: new Date(),
      slaPercent: 72,
      assignee: 'Sarah',
      assigneeAvatar: 'https://i.pravatar.cc/150?img=15',
    },

    {
      id: 1245,
      status: 'RESOLVED',
      priority: 'MEDIUM',
      title: 'Dark mode request',
      createdAt: new Date(),
      slaPercent: 95,
      assignee: 'Mike',
      assigneeAvatar: 'https://i.pravatar.cc/150?img=18',
    },
  ];

  filteredTickets = [...this.tickets];

  // ─────────────────────────────────────────
  // METHODS
  // ─────────────────────────────────────────

  applyFilters() {
    this.filteredTickets = this.tickets.filter((ticket) => {
      const matchSearch = ticket.title.toLowerCase().includes(this.searchQuery.toLowerCase());

      const matchStatus = this.activeStatus === 'ALL' || ticket.status === this.activeStatus;

      const matchPriority =
        this.activePriority === 'ALL' || ticket.priority === this.activePriority;

      return matchSearch && matchStatus && matchPriority;
    });
  }

  setStatus(status: string) {
    this.activeStatus = status;

    this.applyFilters();
  }

  setPriority(priority: string) {
    this.activePriority = priority;

    this.applyFilters();
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'OPEN':
        return 'status-open';

      case 'IN_PROGRESS':
        return 'status-progress';

      case 'RESOLVED':
        return 'status-resolved';

      case 'CLOSED':
        return 'status-closed';

      default:
        return '';
    }
  }

  getPriorityClass(priority: string): string {
    switch (priority) {
      case 'CRITICAL':
        return 'priority-critical';

      case 'HIGH':
        return 'priority-high';

      case 'MEDIUM':
        return 'priority-medium';

      case 'LOW':
        return 'priority-low';

      default:
        return '';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'OPEN':
        return 'fa-folder-open';

      case 'IN_PROGRESS':
        return 'fa-spinner';

      case 'RESOLVED':
        return 'fa-check-circle';

      case 'CLOSED':
        return 'fa-lock';

      default:
        return 'fa-ticket-alt';
    }
  }

  getSlaClass(percent: number): string {
    if (percent >= 90) {
      return 'sla-good';
    }

    if (percent >= 70) {
      return 'sla-medium';
    }

    return 'sla-bad';
  }

  openCreateModal() {
    this.showCreateModal = true;
  }

  closeModal(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal-overlay')) {
      this.showCreateModal = false;
    }
  }

  submitTicket() {
    alert('Ticket submitted successfully');

    this.showCreateModal = false;
  }

  openTicket(ticket: any) {
    console.log(ticket);
  }

  toggleChat() {
    alert('Chat opened');
  }

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.currentUser = {
        name: (localStorage.getItem('prenom') || '') + ' ' + (localStorage.getItem('nom') || ''),

        role: localStorage.getItem('role') || '',

        email: localStorage.getItem('email') || '',

        avatar: 'https://i.pravatar.cc/150?img=12',
      };
    }
  }
}
