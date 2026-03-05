import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AdminUser { id: number; name: string; email: string; createdAt?: string }
export interface AdminRecipe {
  id: number;
  name: string;
  image?: string | null;
  category?: string | null;
  description?: string | null;
  ingredients?: string | null;
  directions?: string | null;
  prepTime?: string | null;
  cookTime?: string | null;
  additionalTime?: string | null;
  totalTime?: string | null;
  servings?: number | null;
}

@Injectable({ providedIn: 'root' })
export class AdminService {
  private apiBase = 'http://localhost/recipe-book/api/admin';

  constructor(private http: HttpClient) {}

  // Users
  listUsers(): Observable<AdminUser[]> {
    return this.http.get<AdminUser[]>(`${this.apiBase}/users.php`);
  }
  createUser(name: string, email: string, password: string): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(`${this.apiBase}/users.php`, { action: 'create', name, email, password });
  }
  updateUser(id: number, name: string, email: string): Observable<{ ok: boolean }> {
    return this.http.post<{ ok: boolean }>(`${this.apiBase}/users.php`, { action: 'update', id, name, email });
  }
  deleteUser(id: number): Observable<{ ok: boolean }> {
    return this.http.post<{ ok: boolean }>(`${this.apiBase}/users.php`, { action: 'delete', id });
  }

  // Recipes by type: 'desserts' | 'meals' | 'fast-food'
  listRecipes(type: 'desserts' | 'meals' | 'fast-food'): Observable<AdminRecipe[]> {
    return this.http.get<AdminRecipe[]>(`${this.apiBase}/recipes.php?type=${encodeURIComponent(type)}`);
  }
  createRecipe(type: 'desserts' | 'meals' | 'fast-food', payload: Omit<AdminRecipe, 'id'>): Observable<{ id: number }> {
    return this.http.post<{ id: number }>(`${this.apiBase}/recipes.php`, { action: 'create', type, ...payload });
  }
  updateRecipe(type: 'desserts' | 'meals' | 'fast-food', id: number, payload: Omit<AdminRecipe, 'id'>): Observable<{ ok: boolean }> {
    return this.http.post<{ ok: boolean }>(`${this.apiBase}/recipes.php`, { action: 'update', type, id, ...payload });
  }
  deleteRecipe(type: 'desserts' | 'meals' | 'fast-food', id: number): Observable<{ ok: boolean }> {
    return this.http.post<{ ok: boolean }>(`${this.apiBase}/recipes.php`, { action: 'delete', type, id });
  }

  uploadImage(file: File): Observable<{ path: string; url: string }> {
    const formData = new FormData();
    formData.append('image', file);
    return this.http.post<{ path: string; url: string }>(`${this.apiBase}/upload.php`, formData);
  }
}


