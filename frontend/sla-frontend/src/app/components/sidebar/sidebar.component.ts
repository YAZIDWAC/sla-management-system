import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './sidebar.component.html',

  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  @Output() pageChange = new EventEmitter<string>();
  activePage = 'dashboard';

  navigate(page: string) {
    this.activePage = page;
    this.pageChange.emit(page);
  }
}
