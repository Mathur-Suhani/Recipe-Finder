import { Injectable } from '@angular/core';

export interface FavoriteItem {
  id: string;
  name: string;
  image?: string | null;
  category?: string | null;
}

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private storageKey = 'rb_favorites';

  getAll(): FavoriteItem[] {
    const raw = localStorage.getItem(this.storageKey);
    try {
      return raw ? (JSON.parse(raw) as FavoriteItem[]) : [];
    } catch {
      return [];
    }
  }

  isFavorited(id: string): boolean {
    const target = String(id);
    return this.getAll().some(r => String(r.id) === target);
  }

  add(item: FavoriteItem): void {
    const items = this.getAll();
    if (!items.find(r => String(r.id) === String(item.id))) {
      items.push(item);
      localStorage.setItem(this.storageKey, JSON.stringify(items));
    }
  }

  remove(id: string): void {
    const items = this.getAll().filter(r => String(r.id) !== String(id));
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  toggle(item: FavoriteItem): void {
    this.isFavorited(item.id) ? this.remove(item.id) : this.add(item);
  }
}


