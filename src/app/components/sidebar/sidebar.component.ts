import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  @Input() isOpen = false;
  // Expose isAdmin as an input so parent can control which menu shows.
  // Default to false (regular user). If you have real auth, pass the role
  // from AppComponent or read from an auth service instead.
  @Input() isAdmin: boolean = false;

  constructor() {
    // keep defaults; set `isAdmin` from parent or auth when available
  }
}