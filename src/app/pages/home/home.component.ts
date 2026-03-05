import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  user: any = null;

  constructor(private auth: AuthService, private router: Router) {
    // Subscribe to router events to refresh user data when navigating back to home
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.loadUserData();
    });
  }

  ngOnInit() {
    this.loadUserData();
  }

  loadUserData() {
    if (this.auth.isLoggedIn()) {
      this.auth.me().subscribe({
        next: res => (this.user = res.user),
        error: () => (this.user = null)
      });
    } else {
      this.user = null;
    }
  }

  goLogin() { 
    this.router.navigate(['/login']); 
  }
  
  goSignup() { 
    this.router.navigate(['/signup']); 
  }
  
  logout() { 
    this.auth.logout(); 
    this.user = null;
    // Reload the page to ensure clean state
    window.location.reload();
  }

  explore() {
    if (this.isLoggedIn) {
      // Navigate to fast-food recipes page when logged in
      this.router.navigate(['/recipes'], { queryParams: { category: 'fast-food' } });
    } else {
      // Navigate to login page when not logged in
      this.router.navigate(['/login']);
    }
  }

  get isLoggedIn(): boolean {
    return this.auth.isLoggedIn() && this.user !== null;
  }
}