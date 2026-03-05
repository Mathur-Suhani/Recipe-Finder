import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { RecipeService } from '../../services/recipe.service';
import { FavoritesService } from '../../services/favorites.service';
import { Recipe } from '../../models/recipe.model';

@Component({
  selector: 'app-fast-food',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarComponent],
  templateUrl: './fast-food.component.html',
  styleUrls: ['./fast-food.component.scss']
})
export class FastFoodComponent implements OnInit {
  searchText = '';
  sortOption = '';

  recipes: Recipe[] = [];
  readonly placeholder = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop';

  constructor(private router: Router, private recipeService: RecipeService, public favs: FavoritesService) {}

  ngOnInit(): void {
    this.recipeService.getFastFoods().subscribe({
      next: (items) => {
        this.recipes = items;
      },
      error: (err) => {
        console.error('Failed to load fast foods:', err);
        this.recipes = [];
      }
    });
  }

  filteredRecipes() {
    let filtered = this.recipes.filter(r =>
      r.name.toLowerCase().includes(this.searchText.toLowerCase())
    );

    if (this.sortOption === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    return filtered;
  }

  viewDetails(recipe: any) {
    localStorage.setItem('selectedRecipe', JSON.stringify(recipe));
    this.router.navigate(['/recipe-detail']);
  }

  toggleFav(recipe: Recipe) {
    this.favs.toggle({ id: recipe.id, name: recipe.name, image: recipe.image, category: recipe.category });
  }

  isFav(recipe: Recipe): boolean {
    return this.favs.isFavorited(String((recipe as any).id));
  }

  onImgError(ev: Event) {
    const el = ev.target as HTMLImageElement;
    if (el && el.src !== this.placeholder) {
      el.src = this.placeholder;
    }
  }
}
