export interface Recipe {
  id: string;
  name: string;
  image: string;
  rating?: number;       // e.g. 4.7
  reviewsCount?: number; // e.g. 98
  prepTime?: string;
  cookTime?: string;
  additionalTime?: string;
  totalTime?: string;
  servings?: number;
  description?: string;
  ingredients?: string[];
  directions?: string[]; // step texts
  photos?: string[];     // gallery thumbnails
  category?: string;
}
