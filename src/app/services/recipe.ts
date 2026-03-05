// src/app/services/recipe.ts
export interface Recipe {
  id: number;
  name: string;
  description: string;
  image: string;
  ingredients: string[];
  category: string;
}