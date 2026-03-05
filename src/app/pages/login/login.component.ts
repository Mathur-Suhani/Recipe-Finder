import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loginType: 'user' | 'admin' = 'user';

  // Fixed admin credentials
  private adminEmail = 'admin@recipebook.local';
  private adminPassword = 'Admin@123';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error = '';
    if (this.loginType === 'admin') {
      if (this.email === this.adminEmail && this.password === this.adminPassword) {
        localStorage.setItem('rb_admin', '1');
        this.router.navigate(['/admin']);
      } else {
        this.error = 'Invalid admin email or password';
      }
      return;
    }

    // Normal user login via API
    this.auth.login(this.email, this.password).subscribe({
      next: () => {
        this.router.navigate(['/']);
        // Ensure UI picks up the token and user state immediately
        setTimeout(() => { window.scrollTo(0, 0); }, 0);
      },
      error: (e) => this.error = e?.error?.error || 'Login failed'
    });
  }
}


