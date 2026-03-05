import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { RecipeListComponent } from './pages/recipe-list/recipe-list';
import { RecipeDetailComponent } from './pages/recipe-detail/recipe-detail.component';
import { FastFoodComponent } from './pages/fast-food/fast-food.component';
import { MealsComponent } from './pages/meals/meals.component';
import { DessertsComponent } from './pages/desserts/desserts.component';
import { LoginComponent } from './pages/login/login.component';
import { SignUpComponent } from './pages/signup/signup.component';
import { AdminDashboardComponent } from './pages/admin/admin-dashboard.component';
import { AdminUsersComponent } from './pages/admin/admin-users.component';
import { AdminRecipesComponent } from './pages/admin/admin-recipes.component';
import { AdminGuard } from './guards/admin.guard';
import { AuthOrAdminGuard } from './guards/auth.guard';
import { ProfileComponent } from './pages/profile/profile.component';
import { FavoritesComponent } from './pages/favorites/favorites.component';
import { AboutComponent } from './pages/about/about.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignUpComponent },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthOrAdminGuard] },
  { path: 'favorites', component: FavoritesComponent, canActivate: [AuthOrAdminGuard] },
  { path: 'admin', component: AdminDashboardComponent, canActivate: [AdminGuard] },
  { path: 'admin/users', component: AdminUsersComponent, canActivate: [AdminGuard] },
  { path: 'admin/recipes', component: AdminRecipesComponent, canActivate: [AdminGuard] },
  { path: 'recipes', component: RecipeListComponent },
  { path: 'fast-food', component: FastFoodComponent },
  { path: 'meals', component: MealsComponent },
  { path: 'desserts', component: DessertsComponent },
  { path: 'recipe-detail', component: RecipeDetailComponent },
  { path: 'about', component: AboutComponent }
];
