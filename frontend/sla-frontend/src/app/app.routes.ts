import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login.component';
import { RequestAccessComponent } from './pages/request-access/request-access.component';
import { SetupPasswordComponent } from './pages/setup-password/setup-password.component';
import { ClientDashboard } from './pages/client-dashboard/client-dashboard';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { DashboardContentComponent } from './pages/dashboard-content/dashboard-content';
import { CreateUserComponent } from './pages/create-user/create-user.component';
import { UsersComponent } from './pages/users/users.component';
import { AgentDashboardComponent } from './pages/agent-dashboard/agent-dashboard.component';
import { AgentHomeComponent } from './pages/agent-dashboard/agent-home/agent-home.component';
import { MyTicketsComponent } from './pages/my-tickets/my-tickets.component';
import { SlaMonitorComponent } from './pages/sla-monitor/sla-monitor.component';
import { HelpdeskDashboardComponent } from './pages/helpdesk-dashboard/helpdesk-dashboard.component';
import { HelpdeskHomeComponent } from './pages/helpdesk-dashboard/helpdesk-home/helpdesk-home.component';
import { ManageTicketsComponent } from './pages/helpdesk-dashboard/manage-tickets/manage-tickets.component';
import { AssignTicketComponent } from './pages/helpdesk-dashboard/assign-ticket/assign-ticket.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Auth
  { path: 'login', component: LoginComponent },
  { path: 'request-access', component: RequestAccessComponent },
  { path: 'setup-password', component: SetupPasswordComponent },
  { path: 'setup-password/:token', component: SetupPasswordComponent },

  // Client
  { path: 'client/dashboard', component: ClientDashboard },

  // Admin
  {
    path: 'admin',
    component: AdminDashboardComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardContentComponent },
      { path: 'users', component: UsersComponent },
      { path: 'create-user', component: CreateUserComponent },
    ],
  },

  // HelpDesk
  {
    path: 'helpdesk',
    component: HelpdeskDashboardComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: HelpdeskHomeComponent },
      { path: 'tickets',   component: ManageTicketsComponent },
      { path: 'assign',    component: AssignTicketComponent },
    ],
  },

  // Agent — layout avec sidebar + topbar
  {
    path: 'agent',
    component: AgentDashboardComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AgentHomeComponent },
      { path: 'tickets', component: MyTicketsComponent },
      { path: 'sla', component: SlaMonitorComponent },
    ],
  },
];
