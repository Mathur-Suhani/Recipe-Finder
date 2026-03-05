import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  user: any = null;
  isAdmin = false;

  constructor(private router: Router, private auth: AuthService, private favs: FavoritesService) {
    this.isAdmin = localStorage.getItem('rb_admin') === '1';
    if (this.auth.isLoggedIn()) {
      this.auth.me().subscribe({ next: res => this.user = res.user, error: () => this.user = null });
    } else if (this.isAdmin) {
      this.user = { name: 'Admin' };
    }
  }

  openSidebar() {
    this.toggleSidebar.emit();
  }

  goHome() { this.router.navigate(['/']); }
  login() { this.router.navigate(['/login']); }
  signup() { this.router.navigate(['/signup']); }
  logout() { this.auth.logout(); localStorage.removeItem('rb_admin'); this.user = null; this.isAdmin = false; this.router.navigate(['/']); }

  goFavorites() { this.router.navigate(['/favorites']); }
  goProfile() { this.router.navigate(['/profile']); }

  get favCount(): number {
    try {
      return this.favs.getAll().length;
    } catch {
      return 0;
    }
  }
}
