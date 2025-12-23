import { computed, Injectable, signal } from '@angular/core';
import { FavoriteMovie } from '@core/models/favorite-movie.model';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private KEY = 'favoriteMovies';
  private favorites = signal<Set<string>>(new Set<string>());

  favorites$ = computed(() => this.favorites() ?? []);

  save(favoriteMovie: FavoriteMovie) {
    if (!this.favorites()?.has(favoriteMovie.poster_path)) {
      this.favorites.update(favorites => new Set([
        ...favorites, 
        favoriteMovie.poster_path
      ]));
      const favorites = Array.from(this.favorites());
      localStorage.setItem(this.KEY, JSON.stringify(favorites));
    }
  }

  get() {
    const data = localStorage.getItem(this.KEY);
    if (!!data?.length) {
      const mapAsArray = JSON.parse(data);
      this.favorites.set(new Set(mapAsArray));
    }
  }

  clear() {
    localStorage.removeItem(this.KEY);
  }
}
