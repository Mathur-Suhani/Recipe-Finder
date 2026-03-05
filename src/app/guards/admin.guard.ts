import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean | UrlTree {
    const isAdmin = localStorage.getItem('rb_admin') === '1';
    return isAdmin ? true : this.router.parseUrl('/login');
  }
}


