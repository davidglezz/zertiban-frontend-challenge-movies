import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  // default route
  { path: '', component: HomeComponent },

  { path: 'movie', redirectTo: '' },
  {
    path: 'movie/:id',
    loadComponent: () =>
      import('./pages/movie-detail/movie-detail.component').then(
        (m) => m.MovieDetailComponent,
      ),
  },

  // wildcard/fallback
  { path: '**', redirectTo: '' },
];
