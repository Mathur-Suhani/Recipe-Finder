// src/app/components/recipe-card/recipe-card.component.ts
import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Recipe } from '../../services/recipe';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipe-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card" (click)="viewDetails()">
      <img [src]="recipe.image" alt="{{ recipe.name }}" />
      <h3>{{ recipe.name }}</h3>
      <p>{{ recipe.description }}</p>
    </div>
  `,
  styles: [`
    .card { background: white; border-radius: 12px; padding: 1rem; cursor: pointer; }
    .card:hover { box-shadow: 0 4px 15px rgba(0,0,0,0.1); }
    img { width: 100%; border-radius: 8px; }
  `]
})
export class RecipeCardComponent {
  @Input() recipe!: Recipe;

  constructor(private router: Router) {}

  viewDetails() {
    this.router.navigate(['/recipe', this.recipe.id]);
  }
}