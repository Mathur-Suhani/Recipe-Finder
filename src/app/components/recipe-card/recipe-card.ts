import { Component, Input } from '@angular/core';
import { Recipe } from '../../services/recipe';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipe-card',
  templateUrl: './recipe-card.html',
  styleUrls: ['./recipe-card.scss']
})
export class RecipeCardComponent {
  @Input() recipe!: Recipe;

  constructor(private router: Router) {}

  openRecipe() {
    this.router.navigate(['/recipe', this.recipe.id]);
  }
}
