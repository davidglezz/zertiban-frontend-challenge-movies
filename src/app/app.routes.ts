import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AddMovieComponent } from './pages/add-movie/add-movie.component';

export const routes: Routes = [
  // default route
  { path: '', component: HomeComponent },

  // Pages
  { path: 'add', component: AddMovieComponent },

  // wildcard/fallback
  { path: '**', redirectTo: '' },
];
