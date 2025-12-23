import { CommonModule } from '@angular/common';
import { Component, inject, OnDestroy } from '@angular/core';
import { ActivatedRoute, NavigationExtras, Router } from '@angular/router';
import { Loader } from "@components/loader/loader";
import { MovieCard } from '@components/movie-card/movie-card';
import { NotFound } from '@components/not-found/not-found';
import { Pagination } from "@components/pagination/pagination";
import { Search } from '@components/search/search';
import { Pagination as IPagination } from "@core/models/pagination.model";
import { MoviesFacade } from '@core/states/movies.facade';
import { takeWhile } from 'rxjs';

@Component({
  selector: 'app-popular-movies',
  imports: [CommonModule, MovieCard, Loader, Search, Pagination, NotFound],
  templateUrl: './popular-movies.html',
  styleUrl: './popular-movies.scss',
})
export class PopularMovies implements OnDestroy {
  private moviesFacade = inject(MoviesFacade)
  private router = inject(Router)
  private route = inject(ActivatedRoute)
  private listening = true;

  movies$ = this.moviesFacade.movieList$;
  page$ = this.moviesFacade.page$;
  total$ = this.moviesFacade.totalPages$;
  isLoading$ = this.moviesFacade.isLoading$;

  constructor() {
    this.route.queryParams
      .pipe(takeWhile(() => this.listening))
      .subscribe(params => {
        const page = parseInt(params['page'] || '1', 10) ?? 1;
        const pageSize = parseInt(params['pageSize'] || '10', 10) ?? 10;
        const query = params['query'] || '';

        if (query) {
          this.moviesFacade.search(query, page, pageSize);
          return;
        }

        this.moviesFacade.loadMovies(page, pageSize);
      });
  }

  pageChanged({ page, pageSize }: IPagination) {
    const navigationExtras: NavigationExtras = {
      relativeTo: this.route,
      queryParams: { page, pageSize },
      queryParamsHandling: 'merge',
    };
    this.router.navigate([], navigationExtras);
  }

  goToMovieDetails(id: number) {
    this.router.navigate(['/details', id])
  }

  searchChange(query: string) {
    const navigationExtras: NavigationExtras = {
      relativeTo: this.route,
      queryParams: { query, page: 1 },
      queryParamsHandling: 'merge',
    };
    this.router.navigate([], navigationExtras);
  }

  ngOnDestroy(): void {
    this.listening = false;
  }
}
