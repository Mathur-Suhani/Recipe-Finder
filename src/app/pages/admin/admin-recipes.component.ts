import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService, AdminRecipe } from '../../services/admin.service';

@Component({
  selector: 'app-admin-recipes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-recipes.component.html',
  styleUrls: ['./admin-recipes.component.scss']
})
export class AdminRecipesComponent {
  active: 'desserts' | 'meals' | 'fast-food' = 'desserts';
  lists: { [K in 'desserts' | 'meals' | 'fast-food']: AdminRecipe[] } = { 'desserts': [], 'meals': [], 'fast-food': [] };
  form: { id: number; type: 'desserts' | 'meals' | 'fast-food'; name: string; image?: string | null; category?: string | null; description?: string | null; ingredients?: string | null; directions?: string | null; prepTime?: string | null; cookTime?: string | null; additionalTime?: string | null; totalTime?: string | null; servings?: number | null } = { id: 0, type: 'desserts', name: '', image: '', category: '', description: '', ingredients: '', directions: '', prepTime: '', cookTime: '', additionalTime: '', totalTime: '', servings: null };
  editing = false;
  showModal = false;
  selectedFile: File | null = null;
  imagePreview: string | null = null;
  uploading = false;

  constructor(private admin: AdminService) {
    this.loadAll();
  }

  loadAll() {
    (['desserts','meals','fast-food'] as const).forEach(t => this.admin.listRecipes(t).subscribe(v => this.lists[t] = v));
  }

  startCreate(type: 'desserts' | 'meals' | 'fast-food') {
    this.editing = false;
    this.form = { id: 0, type, name: '', image: '', category: '', description: '', ingredients: '', directions: '', prepTime: '', cookTime: '', additionalTime: '', totalTime: '', servings: null };
    this.selectedFile = null;
    this.imagePreview = null;
    this.showModal = true;
  }

  edit(item: AdminRecipe, type: 'desserts' | 'meals' | 'fast-food') {
    this.editing = true;

    // helper to normalize server values (arrays -> newline-separated string)
    const normalizeText = (v: any) => {
      if (v == null) return '';
      if (Array.isArray(v)) return v.join('\n');
      if (typeof v === 'object') return JSON.stringify(v);
      return String(v);
    };

    // Try several common server property names as fallbacks
    const ingredientsVal = item.ingredients ?? (item as any).ingredients_list ?? (item as any).ingredientsArray ?? '';
    const directionsVal = (item as any).directions ?? (item as any).instructions ?? (item as any).steps ?? '';

    this.form = {
      id: item.id,
      type,
      name: item.name ?? '',
      image: item.image ?? '',
      category: item.category ?? '',
      description: item.description ?? '',
      ingredients: normalizeText(ingredientsVal),
      directions: normalizeText(directionsVal),
      prepTime: (item as any).prepTime ?? (item as any).prep_time ?? '',
      cookTime: (item as any).cookTime ?? (item as any).cook_time ?? '',
      additionalTime: (item as any).additionalTime ?? (item as any).additional_time ?? '',
      totalTime: (item as any).totalTime ?? (item as any).total_time ?? '',
      servings: item.servings ?? (item as any).servings_count ?? null
    };

    // Generic fallback: if some form fields are still empty, try to find
    // similarly named properties in the `item` (case-insensitive contains).
    Object.keys(this.form).forEach((fk) => {
      // skip id and type
      if (fk === 'id' || fk === 'type') return;
      const val = (this.form as any)[fk];
      if (val === '' || val === null || val === undefined) {
        const match = Object.keys(item).find(k => k.toLowerCase().includes(fk.toLowerCase()));
        if (match) {
          const v = (item as any)[match];
          (this.form as any)[fk] = Array.isArray(v) ? v.join('\n') : (v == null ? '' : v);
        }
      }
    });

    this.selectedFile = null;
    this.imagePreview = item.image ? ('http://localhost/recipe-book/' + (item.image.startsWith('/') ? item.image.substring(1) : item.image)) : null;
    this.showModal = true;
  }

  onFileSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        this.imagePreview = e.target?.result as string;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  save() {
    if (this.selectedFile) {
      this.uploading = true;
      this.admin.uploadImage(this.selectedFile).subscribe({
        next: (res) => {
          this.form.image = res.path;
          this.saveRecipe();
        },
        error: (err) => {
          alert('Image upload failed: ' + (err.error?.error || 'Unknown error'));
          this.uploading = false;
        }
      });
    } else {
      this.saveRecipe();
    }
  }

  private saveRecipe() {
    const { id, type, name, image, category } = this.form;
    const payload: any = { name, image, category, description: this.form.description, ingredients: this.form.ingredients, directions: this.form.directions, prepTime: this.form.prepTime, cookTime: this.form.cookTime, additionalTime: this.form.additionalTime, totalTime: this.form.totalTime, servings: this.form.servings };
    if (this.editing) {
      this.admin.updateRecipe(type, id, payload).subscribe({
        next: () => {
          this.loadAll();
          this.cancel();
          this.uploading = false;
        },
        error: () => {
          this.uploading = false;
        }
      });
    } else {
      this.admin.createRecipe(type, payload).subscribe({
        next: () => {
          this.loadAll();
          this.cancel();
          this.uploading = false;
        },
        error: () => {
          this.uploading = false;
        }
      });
    }
  }

  remove(item: AdminRecipe, type: 'desserts' | 'meals' | 'fast-food') {
    if (confirm(`Delete ${item.name}?`)) {
      this.admin.deleteRecipe(type, item.id).subscribe(() => this.loadAll());
    }
  }

  cancel() {
    this.editing = false;
    this.form = { id: 0, type: this.active, name: '', image: '', category: '', description: '', ingredients: '', directions: '', prepTime: '', cookTime: '', additionalTime: '', totalTime: '', servings: null };
    this.selectedFile = null;
    this.imagePreview = null;
    this.uploading = false;
    this.showModal = false;
  }
}


