import { CommonModule, Location } from '@angular/common';
import { Component, DOCUMENT, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Button } from "@components/button/button";
import { Loader } from "@components/loader/loader";
import { NotFound } from '@components/not-found/not-found';
import { Tag } from '@components/tag/tag';
import { MoviesFacade } from '@core/states/movies.facade';

@Component({
  selector: 'app-movie-details',
  imports: [CommonModule, Loader, Button, Tag, NotFound],
  templateUrl: './movie-details.html',
  styleUrl: './movie-details.scss',
})
export class MovieDetails {
  private moviesFacade = inject(MoviesFacade);
  private location = inject(Location);
  private route = inject(ActivatedRoute);
  private document = inject(DOCUMENT);

  movieDetails$ = this.moviesFacade.movieDetails$;
  isLoading$ = this.moviesFacade.isLoading$;

  constructor() {
    this.route.paramMap.subscribe(params => {
      const id = parseInt(params.get('id') || '1', 10);

      this.moviesFacade.loadMovieById(id);
    });
  }

  goToBack() {
    this.location.back();
  }

  goToHomepage(homepage: string) {
    window.open(homepage, '_blank')
  }
}
