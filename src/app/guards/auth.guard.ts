import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthOrAdminGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean | UrlTree {
    const hasToken = !!localStorage.getItem('rb_token');
    const isAdmin = localStorage.getItem('rb_admin') === '1';
    return hasToken || isAdmin ? true : this.router.parseUrl('/login');
  }
}


