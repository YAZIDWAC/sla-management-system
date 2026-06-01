import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss',
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  showModal = false;
  selectedUser: any = null;
  deleteUserId: number | null = null;
  openActionMenu: number | null = null;

  firstName = '';
  lastName = '';
  email = '';
  telephone = '';
  password = '';
  role = 'CLIENT';

  // Mock extra data keyed by index (phone, company, tickets, createdAt)
  mockExtras: Record<number, { phone: string; company: string; tickets: number | string; createdAt: string }> = {
    0: { phone: '+1 (555) 123-4567', company: 'DXC Technology', tickets: 24,  createdAt: '15/01/2024' },
    1: { phone: '+1 (555) 234-5678', company: 'DXC Technology', tickets: 18,  createdAt: '20/02/2024' },
    2: { phone: '+1 (555) 345-6789', company: 'DXC Technology', tickets: 31,  createdAt: '10/03/2024' },
    3: { phone: '+1 (555) 456-7890', company: 'DXC Technology', tickets: '-', createdAt: '01/12/2023' },
    4: { phone: '+1 (555) 567-8901', company: 'Tech Corp',      tickets: '-', createdAt: '05/04/2024' },
  };

  constructor(private userService: UserService) {}

  ngOnInit(): void { this.loadUsers(); }

  getExtra(index: number) {
    return this.mockExtras[index] ?? { phone: '+1 (555) 000-0000', company: 'DXC Technology', tickets: '-', createdAt: '-' };
  }

  getAvatar(index: number): string {
    return `https://i.pravatar.cc/100?img=${(index % 10) + 1}`;
  }

  get activeUsers()  { return this.users.filter(u => u.status !== 'PENDING'); }
  get pendingUsers() { return this.users.filter(u => u.status === 'PENDING'); }
  get totalUsers()   { return this.activeUsers.length; }
  get totalAdmins()  { return this.activeUsers.filter(u => u.role?.toUpperCase() === 'ADMIN').length; }
  get totalAgents()  { return this.activeUsers.filter(u => u.role?.toUpperCase() === 'AGENT').length; }
  get totalClients()   { return this.activeUsers.filter(u => u.role?.toUpperCase() === 'CLIENT').length; }
  get totalHelpDesk()  { return this.activeUsers.filter(u => u.role?.toUpperCase() === 'HELP_DESK').length; }

  formatDate(dateStr: string): string {
    if (!dateStr) return '-';
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  getRoleLabel(role: string): string {
    const map: Record<string, string> = { AGENT: 'Agent', ADMIN: 'Admin', CLIENT: 'Client', HELP_DESK: 'Help Desk' };
    return map[role?.toUpperCase()] ?? role;
  }

  getRoleClass(role: string): string {
    const map: Record<string, string> = { AGENT: 'role--agent', ADMIN: 'role--admin', CLIENT: 'role--client', HELP_DESK: 'role--helpdesk' };
    return map[role?.toUpperCase()] ?? 'role--client';
  }

  toggleActionMenu(id: number, event: MouseEvent) {
    event.stopPropagation();
    this.openActionMenu = this.openActionMenu === id ? null : id;
  }

  @HostListener('document:click')
  closeMenus() { this.openActionMenu = null; }

  loadUsers() {
    this.userService.getAllUsers().subscribe({
      next: (data) => { setTimeout(() => { this.users = data; }); },
      error: (err) => { console.error(err); },
    });
  }

  createUser() {
    const user = { nom: this.firstName, prenom: this.lastName, email: this.email, telephone: this.telephone, password: this.password, role: this.role, status: 'ACTIVE' };
    this.userService.createUser(user).subscribe({
      next: () => { this.showModal = false; this.loadUsers(); this.resetForm(); },
      error: (err) => { console.error(err); },
    });
  }

  editUser(user: any) { this.selectedUser = { ...user }; this.openActionMenu = null; }

  updateUser() {
    this.userService.updateUser(this.selectedUser.id, this.selectedUser).subscribe({
      next: () => { this.selectedUser = null; this.loadUsers(); },
      error: (err) => { console.error(err); },
    });
  }

  confirmDelete(id: number) { this.deleteUserId = id; this.openActionMenu = null; }

  deleteUser() {
    if (!this.deleteUserId) return;
    this.userService.deleteUser(this.deleteUserId).subscribe({
      next: () => { this.deleteUserId = null; this.loadUsers(); },
      error: (err) => { console.error(err); },
    });
  }

  approveUser(id: number) {
    this.userService.approveUser(id).subscribe({
      next: () => { this.loadUsers(); },
      error: (err) => { console.error(err); },
    });
  }

  resetForm() { this.firstName = ''; this.lastName = ''; this.email = ''; this.telephone = ''; this.password = ''; this.role = 'CLIENT'; }
}
