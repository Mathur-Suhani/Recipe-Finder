import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {
  role: 'admin' | 'user' = 'user';
  name = '';
  email = '';

  constructor(private auth: AuthService) {
    const isAdmin = localStorage.getItem('rb_admin') === '1';
    if (isAdmin) {
      this.role = 'admin';
      this.name = 'Admin';
      this.email = 'admin@recipebook.local';
      return;
    }

    if (this.auth.isLoggedIn()) {
      this.auth.me().subscribe({
        next: (res) => { this.name = res?.user?.name || ''; this.email = res?.user?.email || ''; },
        error: () => {}
      });
    }
  }
}


