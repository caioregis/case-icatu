import { Component, inject, input } from '@angular/core';
import { FavoriteMovie } from '@core/models/favorite-movie.model';
import { Movie } from '@core/models/movie.model';
import { FavoritesService } from '@core/services/favorites';
import { environment } from '@env/environment';

@Component({
  selector: 'app-movie-card',
  imports: [],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.scss',
})
export class MovieCard {
  private favoriteService = inject(FavoritesService)

  data = input.required({ 
    transform: (movie: Movie) => ({
      ...movie,
      backdrop_path: environment.IMG_URL + 'w500' + movie.backdrop_path,
      poster_path: environment.IMG_URL + 'w342' + movie.poster_path,
    }) 
  });

  favoriteMovie(favorite: FavoriteMovie) {
    this.favoriteService.save(favorite);
  }
}
