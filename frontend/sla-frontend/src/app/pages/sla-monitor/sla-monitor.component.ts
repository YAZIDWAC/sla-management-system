import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SlaTicket {
  id: number;
  priority: 'critical' | 'high' | 'medium' | 'low';
  slaStatus: 'BREACHED' | 'WARNING' | 'SAFE';
  title: string;
  client: string;
  slaPct: number;
  dueDate: string;
  breachedAt?: string;
  timeLeft?: string;
}

@Component({
  selector: 'app-sla-monitor',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="sla-page">

      <!-- Header -->
      <div class="page-header">
        <h1 class="page-title">Surveillance SLA</h1>
        <p class="page-subtitle">Statut SLA en temps réel pour tous les tickets assignés</p>
      </div>

      <!-- KPI Cards -->
      <div class="kpi-row">
        <div class="kpi-card kpi-card--red">
          <div class="kpi-card__icon">
            <i class="fas fa-exclamation-triangle"></i>
          </div>
          <div class="kpi-card__body">
            <div class="kpi-card__label">Dépassé</div>
            <div class="kpi-card__value">{{ breachedTickets.length }}</div>
            <div class="kpi-card__sub">Action immédiate requise</div>
          </div>
        </div>

        <div class="kpi-card kpi-card--orange">
          <div class="kpi-card__icon">
            <i class="fas fa-chart-line"></i>
          </div>
          <div class="kpi-card__body">
            <div class="kpi-card__label">À risque</div>
            <div class="kpi-card__value">{{ warningTickets.length }}</div>
            <div class="kpi-card__sub">Agir pour éviter le dépassement</div>
          </div>
        </div>

        <div class="kpi-card kpi-card--green">
          <div class="kpi-card__icon">
            <i class="fas fa-check-circle"></i>
          </div>
          <div class="kpi-card__body">
            <div class="kpi-card__label">Satisfait</div>
            <div class="kpi-card__value">{{ safeTickets.length }}</div>
            <div class="kpi-card__sub">Dans les délais SLA</div>
          </div>
        </div>
      </div>

      <!-- BREACHED Section -->
      <div class="section" *ngIf="breachedTickets.length > 0">
        <h2 class="section-title section-title--red">DÉPASSÉ</h2>
        <div class="ticket-card ticket-card--breached" *ngFor="let t of breachedTickets">
          <div class="ticket-card__header">
            <div class="ticket-card__badges">
              <span class="tid">#{{ t.id }}</span>
              <span class="badge badge--priority" [ngClass]="'badge--' + t.priority">{{ getPriorityFr(t.priority) }}</span>
              <span class="badge badge--breached">DÉPASSÉ</span>
            </div>
            <div class="ticket-card__timing">
              <span class="timing--red" *ngIf="t.breachedAt">
                <i class="fas fa-clock"></i> Dépassé à {{ t.breachedAt }}
              </span>
              <span class="due-date">Échéance : {{ t.dueDate }}</span>
            </div>
          </div>
          <h3 class="ticket-card__title">{{ t.title }}</h3>
          <p class="ticket-card__client">{{ t.client }}</p>
          <div class="sla-bar-wrap">
            <div class="sla-bar-header">
              <span class="sla-label">SLA Écoulé</span>
              <span class="sla-pct sla-pct--red">{{ t.slaPct }}%</span>
            </div>
            <div class="sla-bar">
              <div class="sla-bar__fill sla-bar__fill--red" [style.width.%]="t.slaPct > 100 ? 100 : t.slaPct"></div>
              <div class="sla-bar__marker sla-bar__marker--warn"></div>
              <div class="sla-bar__marker sla-bar__marker--safe"></div>
            </div>
            <div class="sla-bar-labels">
              <span>0%</span>
              <span class="label--warn">50% avert.</span>
              <span class="label--safe">75% ok</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- WARNING Section -->
      <div class="section" *ngIf="warningTickets.length > 0">
        <h2 class="section-title section-title--orange">À RISQUE — AVERTISSEMENT</h2>
        <div class="ticket-card ticket-card--warning" *ngFor="let t of warningTickets">
          <div class="ticket-card__header">
            <div class="ticket-card__badges">
              <span class="tid">#{{ t.id }}</span>
              <span class="badge badge--priority" [ngClass]="'badge--' + t.priority">{{ getPriorityFr(t.priority) }}</span>
              <span class="badge badge--warning">AVERTISSEMENT</span>
            </div>
            <div class="ticket-card__timing">
              <span class="timing--orange" *ngIf="t.timeLeft">
                <i class="fas fa-clock"></i> {{ t.timeLeft }}
              </span>
              <span class="due-date">Échéance : {{ t.dueDate }}</span>
            </div>
          </div>
          <h3 class="ticket-card__title">{{ t.title }}</h3>
          <p class="ticket-card__client">{{ t.client }}</p>
          <div class="sla-bar-wrap">
            <div class="sla-bar-header">
              <span class="sla-label">SLA Écoulé</span>
              <span class="sla-pct sla-pct--orange">{{ t.slaPct }}%</span>
            </div>
            <div class="sla-bar">
              <div class="sla-bar__fill sla-bar__fill--orange" [style.width.%]="t.slaPct"></div>
              <div class="sla-bar__marker sla-bar__marker--warn"></div>
              <div class="sla-bar__marker sla-bar__marker--safe"></div>
            </div>
            <div class="sla-bar-labels">
              <span>0%</span>
              <span class="label--warn">50% avert.</span>
              <span class="label--safe">75% ok</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- SAFE Section -->
      <div class="section" *ngIf="safeTickets.length > 0">
        <h2 class="section-title section-title--green">SATISFAIT</h2>
        <div class="ticket-card ticket-card--safe" *ngFor="let t of safeTickets">
          <div class="ticket-card__header">
            <div class="ticket-card__badges">
              <span class="tid">#{{ t.id }}</span>
              <span class="badge badge--priority" [ngClass]="'badge--' + t.priority">{{ getPriorityFr(t.priority) }}</span>
              <span class="badge badge--safe">SATISFAIT</span>
            </div>
            <div class="ticket-card__timing">
              <span class="due-date">Échéance : {{ t.dueDate }}</span>
            </div>
          </div>
          <h3 class="ticket-card__title">{{ t.title }}</h3>
          <p class="ticket-card__client">{{ t.client }}</p>
          <div class="sla-bar-wrap">
            <div class="sla-bar-header">
              <span class="sla-label">SLA Écoulé</span>
              <span class="sla-pct sla-pct--green">{{ t.slaPct }}%</span>
            </div>
            <div class="sla-bar">
              <div class="sla-bar__fill sla-bar__fill--green" [style.width.%]="t.slaPct"></div>
              <div class="sla-bar__marker sla-bar__marker--warn"></div>
              <div class="sla-bar__marker sla-bar__marker--safe"></div>
            </div>
            <div class="sla-bar-labels">
              <span>0%</span>
              <span class="label--warn">50% avert.</span>
              <span class="label--safe">75% ok</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  `,
  styles: [`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

    :host { display: block; font-family: 'Inter', sans-serif; background: #f4f7fb; }

    .sla-page { padding: 28px 32px 48px; }

    /* Header */
    .page-title { font-size: 26px; font-weight: 800; color: #111827; margin: 0 0 4px; }
    .page-subtitle { font-size: 13.5px; color: #6b7280; margin: 0 0 24px; }

    /* KPI Row */
    .kpi-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 32px; }

    .kpi-card {
      border-radius: 14px;
      padding: 20px 22px;
      display: flex;
      align-items: flex-start;
      gap: 16px;
      border: 1px solid transparent;
    }
    .kpi-card--red    { background: #fff5f5; border-color: #fecaca; }
    .kpi-card--orange { background: #fffbf0; border-color: #fed7aa; }
    .kpi-card--green  { background: #f0fdf4; border-color: #bbf7d0; }

    .kpi-card__icon {
      width: 42px; height: 42px; border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      font-size: 17px; flex-shrink: 0;
    }
    .kpi-card--red    .kpi-card__icon { background: #fee2e2; color: #ef4444; }
    .kpi-card--orange .kpi-card__icon { background: #ffedd5; color: #f97316; }
    .kpi-card--green  .kpi-card__icon { background: #dcfce7; color: #22c55e; }

    .kpi-card__label { font-size: 13px; font-weight: 600; color: #374151; margin-bottom: 4px; }
    .kpi-card__value { font-size: 32px; font-weight: 800; line-height: 1; margin-bottom: 4px; }
    .kpi-card--red    .kpi-card__value { color: #ef4444; }
    .kpi-card--orange .kpi-card__value { color: #f97316; }
    .kpi-card--green  .kpi-card__value { color: #22c55e; }
    .kpi-card__sub { font-size: 12px; }
    .kpi-card--red    .kpi-card__sub { color: #ef4444; }
    .kpi-card--orange .kpi-card__sub { color: #f97316; }
    .kpi-card--green  .kpi-card__sub { color: #22c55e; }

    /* Section */
    .section { margin-bottom: 28px; }
    .section-title {
      font-size: 11px; font-weight: 700; letter-spacing: 1.2px;
      text-transform: uppercase; margin: 0 0 12px; padding-left: 2px;
    }
    .section-title--red    { color: #ef4444; }
    .section-title--orange { color: #f97316; }
    .section-title--green  { color: #22c55e; }

    /* Ticket Card */
    .ticket-card {
      background: #fff;
      border-radius: 12px;
      padding: 18px 20px;
      margin-bottom: 12px;
      border: 1px solid #e5eaf2;
      border-left: 4px solid transparent;
    }
    .ticket-card--breached { border-left-color: #ef4444; }
    .ticket-card--warning  { border-left-color: #f97316; }
    .ticket-card--safe     { border-left-color: #22c55e; }

    .ticket-card__header {
      display: flex; align-items: flex-start;
      justify-content: space-between; margin-bottom: 8px;
    }
    .ticket-card__badges { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

    .tid { font-size: 12.5px; font-weight: 600; color: #6b7280; }

    .badge {
      display: inline-flex; align-items: center;
      padding: 3px 10px; border-radius: 99px;
      font-size: 11.5px; font-weight: 600;
    }
    .badge--priority.badge--critical { background: #fee2e2; color: #dc2626; }
    .badge--priority.badge--high     { background: #ffedd5; color: #c2410c; }
    .badge--priority.badge--medium   { background: #fef9c3; color: #854d0e; }
    .badge--priority.badge--low      { background: #dcfce7; color: #15803d; }
    .badge--breached { background: #fee2e2; color: #dc2626; }
    .badge--warning  { background: #ffedd5; color: #c2410c; }
    .badge--safe     { background: #dcfce7; color: #15803d; }

    .ticket-card__timing { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
    .timing--red    { font-size: 12.5px; font-weight: 600; color: #ef4444; }
    .timing--orange { font-size: 12.5px; font-weight: 600; color: #f97316; }
    .due-date { font-size: 12px; color: #9ca3af; }

    .ticket-card__title  { font-size: 14.5px; font-weight: 600; color: #111827; margin: 0 0 3px; }
    .ticket-card__client { font-size: 12.5px; color: #6b7280; margin: 0 0 14px; }

    /* SLA Bar */
    .sla-bar-wrap { }
    .sla-bar-header {
      display: flex; justify-content: space-between;
      align-items: center; margin-bottom: 6px;
    }
    .sla-label { font-size: 12px; color: #9ca3af; font-weight: 500; }
    .sla-pct { font-size: 13px; font-weight: 700; }
    .sla-pct--red    { color: #ef4444; }
    .sla-pct--orange { color: #f97316; }
    .sla-pct--green  { color: #22c55e; }

    .sla-bar {
      position: relative; height: 8px;
      background: #e5eaf2; border-radius: 99px;
      overflow: visible; margin-bottom: 6px;
    }
    .sla-bar__fill {
      height: 100%; border-radius: 99px;
      transition: width .4s ease;
    }
    .sla-bar__fill--red    { background: #ef4444; }
    .sla-bar__fill--orange { background: #f97316; }
    .sla-bar__fill--green  { background: #22c55e; }

    .sla-bar__marker {
      position: absolute; top: -3px;
      width: 2px; height: 14px; border-radius: 1px;
    }
    .sla-bar__marker--warn { left: 50%; background: #f59e0b; }
    .sla-bar__marker--safe { left: 75%; background: #22c55e; }

    .sla-bar-labels {
      display: flex; justify-content: space-between;
      font-size: 11px; color: #9ca3af;
    }
    .label--warn { color: #f59e0b; font-weight: 500; }
    .label--safe { color: #22c55e; font-weight: 500; }
  `]
})
export class SlaMonitorComponent {

  allTickets: SlaTicket[] = [
    {
      id: 1251, priority: 'critical', slaStatus: 'BREACHED',
      title: 'Panne serveur — Environnement de production hors ligne',
      client: 'TechCorp Solutions', slaPct: 22,
      dueDate: '21 mai, 10:00', breachedAt: '9h15'
    },
    {
      id: 1247, priority: 'critical', slaStatus: 'BREACHED',
      title: 'Impossible de se connecter — erreur d\'authentification',
      client: 'InnovateTech Inc', slaPct: 45,
      dueDate: '21 mai, 13:45'
    },
    {
      id: 1255, priority: 'high', slaStatus: 'WARNING',
      title: 'Crash de l\'application mobile sur iOS 17.4',
      client: 'StartupXYZ', slaPct: 55,
      dueDate: '21 mai, 15:00', timeLeft: '5h 10m'
    },
    {
      id: 1244, priority: 'high', slaStatus: 'WARNING',
      title: 'Limite de requêtes API dépassée — augmentation du quota nécessaire',
      client: 'Enterprise Corp', slaPct: 65,
      dueDate: '21 mai, 18:15', timeLeft: '8h 45m'
    },
    {
      id: 1252, priority: 'high', slaStatus: 'SAFE',
      title: 'Timeout de connexion à la base de données après migration',
      client: 'DataSystems LLC', slaPct: 75,
      dueDate: '22 mai, 10:00'
    },
    {
      id: 1253, priority: 'medium', slaStatus: 'SAFE',
      title: 'Les permissions utilisateur ne s\'appliquent pas correctement',
      client: 'MediaGroup Co', slaPct: 82,
      dueDate: '22 mai, 16:00'
    },
  ];

  get breachedTickets() { return this.allTickets.filter(t => t.slaStatus === 'BREACHED'); }
  get warningTickets()  { return this.allTickets.filter(t => t.slaStatus === 'WARNING'); }
  get safeTickets()     { return this.allTickets.filter(t => t.slaStatus === 'SAFE'); }

  getPriorityFr(p: string): string {
    const map: Record<string, string> = {
      critical: 'Critique', high: 'Haute', medium: 'Moyenne', low: 'Faible'
    };
    return map[p] || p;
  }
}
