import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  // default route
  { path: '', component: HomeComponent },

  // wildcard/fallback
  { path: '**', redirectTo: '' },
];
