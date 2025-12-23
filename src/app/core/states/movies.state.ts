import { inject, Injectable, signal } from "@angular/core";
import { Movie, MovieDetails } from "@core/models/movie.model";
import { Response } from "@core/models/response.model";
import { MoviesService } from "@core/services/movies";
import { finalize } from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class MoviesStore {
  private moviesService = inject(MoviesService);

  private listData = signal<Response<Movie> | null>(null);
  private currentData = signal<MovieDetails | null>(null);
  private loading = signal(false);
  private searchTerm = signal('');

  listData$ = this.listData.asReadonly();
  loading$ = this.loading.asReadonly();
  currentData$ = this.currentData.asReadonly();
  searchTerm$ = this.currentData.asReadonly();

  loadMovies(page = 1, itemsPerPage = 10) {
    this.loading.set(true);
    
    this.moviesService.getPopularMovies(page)
      .pipe(
        finalize(() => this.loading.set(false))
      )
      .subscribe(res => this.setListData(res, itemsPerPage));
  }
  
  loadMovieById(id: number) {
    this.loading.set(true);

    this.moviesService.getMovieById(id)
      .pipe(
        finalize(() => this.loading.set(false))
      )
      .subscribe(res => this.setMovieData(res));
  }

  search(search: string, page = 1, itemsPerPage = 10) {
    this.loading.set(true);
    this.searchTerm.set(search);

    this.moviesService.getMoviesBySearch(search, page)
      .pipe(
        finalize(() => this.loading.set(false))
      )
      .subscribe(res => this.setListData(res, itemsPerPage));
  }
  
  private setListData(response: Response<Movie>, itemsPerPage: number) {
    this.listData.set({
      ...response,
      results: response.results.slice(0, itemsPerPage) ?? []
    });
  }
  
  private setMovieData(movie: MovieDetails) {
    this.currentData.set(movie ?? null);
  }
}