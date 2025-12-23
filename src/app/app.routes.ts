import { Routes } from '@angular/router';
import { NotFound } from '@components/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'popular'
  },
  {
    path: 'popular',
    loadComponent: () => import('./pages/popular-movies/popular-movies').then(m => m.PopularMovies),
  },
  {
    path: 'details/:id',
    loadComponent: () => import('./pages/movie-details/movie-details').then(m => m.MovieDetails),
  },
  { path: '**', component: NotFound }
];
