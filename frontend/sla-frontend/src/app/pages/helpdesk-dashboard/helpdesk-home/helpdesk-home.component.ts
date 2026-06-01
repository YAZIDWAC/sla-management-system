import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-helpdesk-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './helpdesk-home.component.html',
  styleUrl: './helpdesk-home.component.scss',
})
export class HelpdeskHomeComponent {

  stats = [
    { icon: 'fas fa-ticket-alt', color: 'blue',   value: '156', label: 'Tickets Actifs',    sub: '+23 aujourd\'hui' },
    { icon: 'fas fa-user-check', color: 'green',  value: '124', label: 'Tickets Affectés',  sub: '79% du total'    },
    { icon: 'fas fa-exclamation-triangle', color: 'red', value: '8', label: 'SLA Violations', sub: '-3 depuis hier' },
    { icon: 'fas fa-clock',      color: 'orange', value: '3.2h', label: 'Temps Moyen',       sub: '-25% plus rapide' },
  ];

  // Pie chart: Ouverts 64, En cours 52, Résolus 40 — total 156
  pieTotal = 156;
  pieSlices = [
    { label: 'Ouverts',  value: 64, color: '#4A90E2' },
    { label: 'En cours', value: 52, color: '#F97316' },
    { label: 'Résolus',  value: 40, color: '#22C55E' },
  ];

  // Line chart data — 7 days
  chartDays = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
  created  = [29, 33, 40, 35, 45, 18, 15];
  resolved = [25, 30, 38, 32, 42, 16, 14];

  // SVG line helpers (viewBox 0 0 460 140)
  private toPoints(data: number[], max: number, w = 460, h = 120): string {
    return data.map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - (v / max) * h;
      return `${x},${y}`;
    }).join(' ');
  }

  get maxVal(): number { return Math.max(...this.created, ...this.resolved) + 8; }
  get createdPoints():  string { return this.toPoints(this.created,  this.maxVal); }
  get resolvedPoints(): string { return this.toPoints(this.resolved, this.maxVal); }

  // Pie chart as SVG
  get pieSegments(): { d: string; color: string; label: string; value: number }[] {
    const cx = 90, cy = 90, r = 80;
    let startAngle = -Math.PI / 2;
    return this.pieSlices.map(slice => {
      const angle = (slice.value / this.pieTotal) * 2 * Math.PI;
      const endAngle = startAngle + angle;
      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);
      const large = angle > Math.PI ? 1 : 0;
      const d = `M ${cx},${cy} L ${x1},${y1} A ${r},${r} 0 ${large},1 ${x2},${y2} Z`;
      startAngle = endAngle;
      return { d, color: slice.color, label: slice.label, value: slice.value };
    });
  }

  // Y-axis labels
  get yLabels(): number[] {
    const max = this.maxVal;
    return [max, Math.round(max * 0.75), Math.round(max * 0.5), Math.round(max * 0.25), 0];
  }
}
