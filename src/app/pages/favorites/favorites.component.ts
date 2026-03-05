import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FavoritesService, FavoriteItem } from '../../services/favorites.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss']
})
export class FavoritesComponent {
  items: FavoriteItem[] = [];

  constructor(private favs: FavoritesService, private router: Router) {
    this.refresh();
  }

  refresh() {
    this.items = this.favs.getAll();
  }

  remove(id: string) {
    this.favs.remove(id);
    this.refresh();
  }

  open(item: FavoriteItem) {
    localStorage.setItem('selectedRecipe', JSON.stringify(item));
    this.router.navigate(['/recipe-detail']);
  }
}


