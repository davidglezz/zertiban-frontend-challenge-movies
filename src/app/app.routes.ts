import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MovieDetailComponent } from './pages/movie-detail/movie-detail.component';

export const routes: Routes = [
  // default route
  { path: '', component: HomeComponent },

  { path: 'movie', redirectTo: '' },
  {
    path: 'movie/:id',
    //loadComponent: () => import('./pages/movie-detail/movie-detail.component') as any,
    component: MovieDetailComponent,
  },

  // wildcard/fallback
  { path: '**', redirectTo: '' },
];
