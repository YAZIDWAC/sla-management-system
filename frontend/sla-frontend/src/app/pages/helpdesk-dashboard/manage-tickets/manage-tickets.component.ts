import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Ticket {
  id: number;
  title: string;
  category: string;
  priority: string;
  status: string;
  assignee: string | null;
  assigneeImg: string | null;
  slaPct: number;
  createdAt: string;
}

@Component({
  selector: 'app-manage-tickets',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-tickets.component.html',
  styleUrl: './manage-tickets.component.scss',
})
export class ManageTicketsComponent {

  searchText = '';
  activePriority = 'Tous';
  activeStatus   = 'Tous';

  priorities = ['Tous', 'critical', 'high', 'medium', 'low'];
  statuses   = ['Tous', 'open', 'En cours', 'resolved', 'closed'];

  allTickets: Ticket[] = [
    { id: 1250, title: 'Erreur d\'authentification - Production', category: 'Technique',    priority: 'critical', status: 'open',      assignee: 'Sarah Chen',    assigneeImg: 'https://i.pravatar.cc/100?img=1',  slaPct: 35,  createdAt: '2026-06-01 09:30' },
    { id: 1249, title: 'Problème de performance API',            category: 'Performance',   priority: 'high',     status: 'En cours',  assignee: 'Mike Rodriguez', assigneeImg: 'https://i.pravatar.cc/100?img=3', slaPct: 68,  createdAt: '2026-06-01 08:15' },
    { id: 1248, title: 'Demande de fonctionnalité - Dark Mode',  category: 'Amélioration',  priority: 'low',      status: 'open',      assignee: null,            assigneeImg: null,                               slaPct: 92,  createdAt: '2026-05-31 16:45' },
    { id: 1247, title: 'Panne serveur base de données',          category: 'Technique',     priority: 'critical', status: 'En cours',  assignee: 'Alex Johnson',   assigneeImg: 'https://i.pravatar.cc/100?img=5', slaPct: 100, createdAt: '2026-05-31 11:20' },
    { id: 1246, title: 'Erreur export rapport PDF',              category: 'Bug',           priority: 'medium',   status: 'resolved',  assignee: 'Sarah Chen',    assigneeImg: 'https://i.pravatar.cc/100?img=1',  slaPct: 55,  createdAt: '2026-05-30 14:00' },
    { id: 1245, title: 'Accès refusé module facturation',        category: 'Accès',         priority: 'high',     status: 'closed',    assignee: 'Mike Rodriguez', assigneeImg: 'https://i.pravatar.cc/100?img=3', slaPct: 80,  createdAt: '2026-05-29 10:30' },
  ];

  get filtered(): Ticket[] {
    return this.allTickets.filter(t => {
      const matchPri = this.activePriority === 'Tous' || t.priority === this.activePriority;
      const matchSta = this.activeStatus   === 'Tous' || t.status   === this.activeStatus;
      const matchTxt = !this.searchText || t.title.toLowerCase().includes(this.searchText.toLowerCase()) || `#${t.id}`.includes(this.searchText);
      return matchPri && matchSta && matchTxt;
    });
  }

  get totalCount():    number { return this.allTickets.length; }
  get openCount():     number { return this.allTickets.filter(t => t.status === 'open').length; }
  get inProgressCount(): number { return this.allTickets.filter(t => t.status === 'En cours').length; }
  get unassignedCount(): number { return this.allTickets.filter(t => !t.assignee).length; }

  getPriorityClass(p: string): string {
    const m: Record<string, string> = { critical: 'pri--critical', high: 'pri--high', medium: 'pri--medium', low: 'pri--low' };
    return m[p] ?? '';
  }

  getStatusClass(s: string): string {
    const m: Record<string, string> = { open: 'sta--open', 'En cours': 'sta--inprogress', resolved: 'sta--resolved', closed: 'sta--closed' };
    return m[s] ?? '';
  }

  getSlaFill(pct: number): string {
    if (pct >= 80) return 'fill--red';
    if (pct >= 50) return 'fill--orange';
    return 'fill--green';
  }

  getSlaColor(pct: number): string {
    if (pct >= 80) return 'pct--red';
    if (pct >= 50) return 'pct--orange';
    return 'pct--green';
  }
}
