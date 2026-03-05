import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-recipe-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recipe-detail.component.html',
  styleUrls: ['./recipe-detail.component.scss']
})
export class RecipeDetailComponent implements OnInit {
  recipe: any;
  cookMode = false;
  readonly placeholder = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop';

  constructor(
    private router: Router,
    private favs: FavoritesService,
    private admin: AdminService
  ) {}

  ngOnInit(): void {
    const stored = localStorage.getItem('selectedRecipe');
    if (stored) {
      this.recipe = JSON.parse(stored);

      // Auto-fix missing directions by fetching full data
      if (!this.hasDirections) {
        this.tryFetchFullRecipe();
      }
    }
  }

  private tryFetchFullRecipe() {
    const id = this.recipe?.id;
    if (!id) return;

    const cat = (this.recipe.category || '').toString().toLowerCase().trim();
    let type: 'desserts' | 'meals' | 'fast-food' | null = null;

    if (cat.includes('dessert')) type = 'desserts';
    else if (cat.includes('fast') || cat === 'fast-food') type = 'fast-food';
    else if (cat.includes('meal') || cat.includes('main')) type = 'meals';

    if (!type) {
      this.tryAllTypes(id);
      return;
    }

    this.admin.listRecipes(type).subscribe({
      next: (list) => {
        const found = list.find(r => String(r.id) === String(id));
        if (found) {
          if (found.image) {
            const base = 'http://localhost/recipe-book/';
            found.image = found.image.startsWith('/')
              ? base + found.image.substring(1)
              : base + found.image;
          }
          this.recipe = { ...this.recipe, ...found };
        }
      },
      error: (err) => console.error('Fetch failed:', err)
    });
  }

  private tryAllTypes(id: string | number) {
    const types: Array<'desserts' | 'meals' | 'fast-food'> = ['desserts', 'meals', 'fast-food'];
    types.forEach(type =>
      this.admin.listRecipes(type).subscribe({
        next: (list) => {
          const found = list.find(r => String(r.id) === String(id));
          if (found) {
            if (found.image) {
              const base = 'http://localhost/recipe-book/';
              found.image = found.image.startsWith('/')
                ? base + found.image.substring(1)
                : base + found.image;
            }
            this.recipe = { ...this.recipe, ...found };
          }
        }
      })
    );
  }

  // FIXED: Now handles \n, \\n, <br>, numbered lists, bullets — everything
  get directionsList(): string[] {
    if (!this.recipe?.directions) return [];

    let text = String(this.recipe.directions);

    // 1. Unescape \\n → real newline
    text = text.replace(/\\n/g, '\n').replace(/\\r\\n/g, '\n');

    // 2. HTML <br> → newline
    text = text.replace(/<br\s*\/?>/gi, '\n');

    // 3. Split by real newlines
    let steps = text
      .split(/\r?\n/)
      .map(s => s.trim())
      .filter(s => s.length > 0);

    // 4. If still one block, try smart step detection
    if (steps.length <= 1) {
      const numbered = text.match(/\d+[\.\)]\s+[^\d]+/g);
      if (numbered) {
        steps = numbered.map(s => s.replace(/^\d+[\.\)]\s*/, '').trim());
      }
    }

    // 5. Final fallback: split long text into sentences
    if (steps.length === 1 && steps[0].length > 200) {
      steps = steps[0]
        .split(/(?<=[\.!?])\s+/)
        .map(s => s.trim())
        .filter(s => s.length > 10);
    }

    return steps;
  }

  get ingredientsList(): string[] {
    if (!this.recipe?.ingredients) return [];

    if (Array.isArray(this.recipe.ingredients)) {
      return this.recipe.ingredients.filter((i: any) => i && i.trim());
    }

    let text = String(this.recipe.ingredients)
      .replace(/\\n/g, '\n')
      .replace(/<br\s*\/?>/gi, '\n');

    return text
      .split(/\r?\n/)
      .map(i => i.trim())
      .filter(i => i)
      .concat(
        text.includes(',') && !text.includes('\n')
          ? text.split(',').map(i => i.trim()).filter(i => i)
          : []
      );
  }

  get hasDirections(): boolean {
    return this.directionsList.length > 0;
  }

  get hasIngredients(): boolean {
    return this.ingredientsList.length > 0;
  }

  goBack() {
    this.router.navigate(['/']);
  }

  isFav(recipe: any): boolean {
    return this.favs.isFavorited(String(recipe.id));
  }

  toggleFav(recipe: any) {
    this.favs.toggle({
      id: recipe.id,
      name: recipe.name,
      image: recipe.image,
      category: recipe.category
    });
  }

  onImgError(ev: Event) {
    const el = ev.target as HTMLImageElement;
    if (el && el.src !== this.placeholder) {
      el.src = this.placeholder;
    }
  }
}