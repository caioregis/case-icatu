import { computed, inject, Injectable } from "@angular/core";
import { MoviesStore } from "./movies.state";

@Injectable({
  providedIn: 'root',
})
export class MoviesFacade {
  private moviesStore = inject(MoviesStore);

  movieList$ = computed(() => this.moviesStore.listData$()?.results ?? []);
  page$ = computed(() => this.moviesStore.listData$()?.page ?? 0);
  totalPages$ = computed(() => this.moviesStore.listData$()?.total_pages ?? 0);
  isLoading$ = computed(() => this.moviesStore.loading$());
  movieDetails$ = computed(() => this.moviesStore.currentData$())
  searchTerm$ = computed(() => this.moviesStore.searchTerm$())

  loadMovies(page = 1, itemsPerPage = 10) {
    this.moviesStore.loadMovies(page, itemsPerPage);
  }

  loadMovieById(id: number) {
    this.moviesStore.loadMovieById(id);
  }

  search(search: string, page = 1, itemsPerPage = 10) {
    this.moviesStore.search(search, page, itemsPerPage);
  }
}