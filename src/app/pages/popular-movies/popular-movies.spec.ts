import { ComponentFixture, TestBed } from '@angular/core/testing';

import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { MoviesFacade } from '@core/states/movies.facade';
import { PopularMovies } from './popular-movies';

describe('PopularMovies', () => {
  let component: PopularMovies;
  let fixture: ComponentFixture<PopularMovies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopularMovies],
      providers: [
        provideRouter([]),
        { 
          provide: MoviesFacade, 
          useFactory: () => ({
            movieList$: signal([]),
            page$: signal(1),
            totalPages$: signal(1),
            isLoading$: signal(false),
          })
        }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopularMovies);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
