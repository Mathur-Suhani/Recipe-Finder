import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, SidebarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'Recipe Book';
  private _isSidebarOpen = false;
  private autoCloseTimer: any;

  get isSidebarOpen(): boolean {
    return this._isSidebarOpen;
  }

  set isSidebarOpen(value: boolean) {
    this._isSidebarOpen = value;
    this.resetAutoClose();
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  private resetAutoClose() {
    if (this.autoCloseTimer) {
      clearTimeout(this.autoCloseTimer);
    }
    if (this._isSidebarOpen) {
      // Auto-close after 5.5 seconds (5500ms)
      this.autoCloseTimer = setTimeout(() => {
        this._isSidebarOpen = false;
      }, 5500);
    }
  }

  ngOnInit() {
    // Initial setup
  }

  ngOnDestroy() {
    if (this.autoCloseTimer) {
      clearTimeout(this.autoCloseTimer);
    }
  }
}
