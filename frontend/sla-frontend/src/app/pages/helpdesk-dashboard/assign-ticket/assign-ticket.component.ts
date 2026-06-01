import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-assign-ticket',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './assign-ticket.component.html',
  styleUrl: './assign-ticket.component.scss',
})
export class AssignTicketComponent {

  agents = [
    { id: 1, name: 'Sarah Chen',     role: 'Agent',  img: 'https://i.pravatar.cc/100?img=1', active: 3 },
    { id: 2, name: 'Mike Rodriguez', role: 'Agent',  img: 'https://i.pravatar.cc/100?img=3', active: 2 },
    { id: 3, name: 'Alex Johnson',   role: 'Agent',  img: 'https://i.pravatar.cc/100?img=5', active: 4 },
    { id: 4, name: 'Emma Dupont',    role: 'Agent',  img: 'https://i.pravatar.cc/100?img=7', active: 1 },
  ];

  unassignedTickets = [
    { id: 1248, title: 'Demande de fonctionnalité - Dark Mode', priority: 'low',    slaPct: 92 },
    { id: 1253, title: 'Erreur 500 - Module de facturation',    priority: 'high',   slaPct: 61 },
    { id: 1254, title: 'Lenteur interface mobile',              priority: 'medium', slaPct: 44 },
    { id: 1256, title: 'Notification email manquante',          priority: 'low',    slaPct: 28 },
  ];

  selectedTicketId: number | null = null;
  selectedAgentId: number | null = null;
  assigned: { ticketId: number; agentId: number }[] = [];
  successMsg = '';

  selectTicket(id: number) {
    this.selectedTicketId = this.selectedTicketId === id ? null : id;
  }

  assign() {
    if (!this.selectedTicketId || !this.selectedAgentId) return;
    this.assigned.push({ ticketId: this.selectedTicketId, agentId: this.selectedAgentId });
    const agent = this.agents.find(a => a.id === this.selectedAgentId);
    const ticket = this.unassignedTickets.find(t => t.id === this.selectedTicketId);
    this.successMsg = `#${ticket?.id} affecté à ${agent?.name}`;
    this.unassignedTickets = this.unassignedTickets.filter(t => t.id !== this.selectedTicketId);
    this.selectedTicketId = null;
    this.selectedAgentId = null;
    setTimeout(() => { this.successMsg = ''; }, 3000);
  }

  getPriorityClass(p: string): string {
    const m: Record<string, string> = { critical: 'pri--critical', high: 'pri--high', medium: 'pri--medium', low: 'pri--low' };
    return m[p] ?? '';
  }

  getSlaFill(pct: number): string {
    if (pct >= 80) return 'fill--red';
    if (pct >= 50) return 'fill--orange';
    return 'fill--green';
  }
}
