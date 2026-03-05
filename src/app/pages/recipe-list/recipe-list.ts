import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // needed for ngModel
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-recipe-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './recipe-list.html',
  styleUrls: ['./recipe-list.scss']
})
export class RecipeListComponent {
  recipes = [
    {
      id: 1,
      name: 'White Sauce Pasta',
      description: 'Creamy and delicious Italian pasta dish.',
      image: 'assets/images/pasta.jpg',
      ingredients: ['Pasta', 'Cheese', 'Cream'],
      category: 'Italian'
    },
    {
      id: 2,
      name: 'Chicken Burger',
      description: 'Juicy burger with spicy sauce.',
      image: 'assets/images/burger.jpg',
      ingredients: ['Bun', 'Chicken', 'Mayo'],
      category: 'Fast Food'
    },
    {
      id: 3,
      name: 'Chocolate Pancakes',
      description: 'Fluffy pancakes with chocolate syrup.',
      image: 'assets/images/pancakes.jpg',
      ingredients: ['Flour', 'Eggs', 'Chocolate'],
      category: 'Dessert'
    }
  ];

  searchText = '';
  selectedCategory = '';
  sortOption = '';

  get categories(): string[] {
    return [...new Set(this.recipes.map(r => r.category))];
  }

  filteredRecipes() {
    let filtered = this.recipes.filter(recipe =>
      recipe.name.toLowerCase().includes(this.searchText.toLowerCase()) &&
      (this.selectedCategory ? recipe.category === this.selectedCategory : true)
    );

    if (this.sortOption === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (this.sortOption === 'category') {
      filtered.sort((a, b) => a.category.localeCompare(b.category));
    }

    return filtered;
  }
}
