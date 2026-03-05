import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Recipe } from '../models/recipe.model';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private apiBase = 'http://localhost/recipe-book/api';

  constructor(private http: HttpClient) {}

  getDesserts(): Observable<Recipe[]> {
    return this.http.get<Recipe[]>(`${this.apiBase}/desserts.php`).pipe(
      map(list => list.map(r => ({ ...r, image: this.toAbsolute(r.image as any) })))
    );
  }

  getFastFoods(): Observable<Recipe[]> {
    return this.http.get<Recipe[]>(`${this.apiBase}/fast_foods.php`).pipe(
      map(list => list.map(r => ({ ...r, image: this.toAbsolute(r.image as any) })))
    );
  }

  getMeals(): Observable<Recipe[]> {
    return this.http.get<Recipe[]>(`${this.apiBase}/meals.php`).pipe(
      map(list => list.map(r => ({ ...r, image: this.toAbsolute(r.image as any) })))
    );
  }

  private toAbsolute(url: string | null | undefined): string {
    const placeholder = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop';
    if (!url || url.trim().length === 0) return placeholder;
    if (/^https?:\/\//i.test(url)) return url;
    const baseRoot = 'http://localhost/recipe-book/';
    // Use the path exactly as saved in DB under the project root
    return baseRoot + (url.startsWith('/') ? url.substring(1) : url);
  }
}
