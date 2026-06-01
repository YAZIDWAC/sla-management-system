import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { UsersComponent } from '../users/users.component';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, SidebarComponent, UsersComponent],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss',
})
export class AdminDashboardComponent {
  currentPage = 'dashboard';

  showPage(page: string) { this.currentPage = page; }

  barData = [
    { day: 'Lun', value: 44 },
    { day: 'Mar', value: 51 },
    { day: 'Mer', value: 38 },
    { day: 'Jeu', value: 64 },
    { day: 'Ven', value: 47 },
    { day: 'Sam', value: 28 },
    { day: 'Dim', value: 21 },
  ];

  violations = [
    { label: '#1247 - Tech Corp',      time: 'Il y a 2 heures',  priority: 'critical' },
    { label: '#1244 - StartupXYZ',     time: 'Il y a 4 heures',  priority: 'high'     },
    { label: '#1239 - Enterprise Inc', time: 'Il y a 6 heures',  priority: 'medium'   },
  ];

  criticalTickets = [
    { label: '#1250 - Server outage - Production', assignee: 'Sarah Chen',    slaPct: 35,  priority: 'critical' },
    { label: '#1249 - API rate limit issue',        assignee: 'Mike Rodriguez', slaPct: 68, priority: 'high'     },
    { label: '#1248 - Feature request - Dark mode', assignee: 'Alex Johnson',  slaPct: 92, priority: 'low'      },
  ];

  getPriorityFr(p: string): string {
    const map: Record<string, string> = { critical: 'Critique', high: 'Haute', medium: 'Moyenne', low: 'Faible' };
    return map[p] ?? p;
  }

  getSlaColor(pct: number): string {
    if (pct >= 80) return 'pct--green';
    if (pct >= 50) return 'pct--orange';
    return 'pct--red';
  }

  getSlaFill(pct: number): string {
    if (pct >= 80) return 'fill--green';
    if (pct >= 50) return 'fill--orange';
    return 'fill--red';
  }
}
