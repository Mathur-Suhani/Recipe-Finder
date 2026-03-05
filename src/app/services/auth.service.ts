import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';

interface AuthResponse {
  token: string;
  user: { id: number; name: string; email: string };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiBase = 'http://localhost/recipe-book/api/auth';
  private tokenKey = 'rb_token';

  constructor(private http: HttpClient) {}

  signup(name: string, email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiBase}/signup.php`, { name, email, password }).pipe(
      map(res => {
        this.setToken(res.token);
        return res;
      })
    );
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiBase}/login.php`, { email, password }).pipe(
      map(res => {
        this.setToken(res.token);
        return res;
      })
    );
  }

  me(): Observable<any> {
    const token = this.getToken();
    const headers = token && token !== 'null' && token !== 'undefined'
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : new HttpHeaders();
    return this.http.get<any>(`${this.apiBase}/me.php`, { headers });
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    return typeof token === 'string' && token.length > 0 && token !== 'null' && token !== 'undefined';
  }

  private setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  private getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
}


