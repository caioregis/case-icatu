import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ToasterService } from '@components/toaster/toaster.service';
import { Movie, MovieDetails } from '@core/models/movie.model';
import { Response } from '@core/models/response.model';
import { environment } from '@env/environment';
import { catchError, delay, map, of, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private httpClient = inject(HttpClient);
  private toasterService = inject(ToasterService);

  private commonParams = new HttpParams()
    .set('language', 'pt-BR')
    .set('api_key', environment.API_KEY);

  getPopularMovies(offset = 1) {
    const httpParams = this.commonParams
      .set('page', offset);
    
    return this.httpClient
      .get<Response<Movie>>(`${environment.API_URL}movie/popular`, { params: httpParams })
      .pipe(
        delay(1000),
        catchError(({error}) => {
          this.toasterService.show(error.status_message, 'error');
          return of();
        }),
      )
  }

  getMovieById(id: number) {
    return this.httpClient
      .get<MovieDetails>(`${environment.API_URL}movie/${id}`, { params: this.commonParams })
      .pipe(
        delay(1000),
        catchError(() => throwError(() => new Error('Not Found'))),
        map(response => ({
          ...response,
          backdrop_path: environment.IMG_URL + 'original' + response.backdrop_path,
          poster_path: environment.IMG_URL + 'original' + response.poster_path,
        }))
      )
  }

  getMoviesBySearch(search: string, offset = 1) {
    const httpParams = this.commonParams
      .set('query', search)
      .set('page', offset);
  
    return this.httpClient
      .get<Response<Movie>>(`${environment.API_URL}search/movie`, { params: httpParams })
      .pipe(
        delay(1000),
        catchError(({error}) => {
          this.toasterService.show(error.status_message, 'error');
          return of();
        }),
      )
  }
}
