import { inject, Injectable } from '@angular/core';
import {
  BehaviorSubject,
  catchError,
  forkJoin,
  from,
  map,
  Observable,
  of,
} from 'rxjs';

import { Movie } from '../models/movies.model';
import { ApiService, ApiServiceMovie } from '../api/api.service';
import { LocalDbService } from './local-db.service';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private api = inject(ApiService);
  private localDb = inject(LocalDbService);

  movies$ = new BehaviorSubject<Movie[]>([]);
  isLoading$ = new BehaviorSubject<boolean>(false);

  error$ = new BehaviorSubject<boolean>(false);

  constructor() {
    this.updateMovies();
  }

  public getMovies(): Observable<Movie[]> {
    return this.movies$;
  }

  public updateMovies() {
    this.isLoading$.next(true);
    this.error$.next(false);
    forkJoin({
      api: this.api.getData().pipe(
        catchError(() => {
          this.error$.next(true);
          return of([]);
        }),
        map(toMovieArray),
      ),
      local: from(this.localDb.getMovies()),
    }).subscribe(({ api, local }) => {
      this.movies$.next([...api, ...local]);
      this.isLoading$.next(false);
    });
  }

  public async addMovie(movie: Movie) {
    const movieWithId = { ...movie, id: createId(movie) };
    // Optimistic update
    this.movies$.next([...this.movies$.getValue(), movieWithId]);
    // The real/persistent update
    await this.localDb.saveMovie({ ...movie, id: createId(movie) });
    this.updateMovies();
  }
}

/**
 * Creates a "unique" id for a movie based on its title (expected to be unique in this context)
 */
function createId({ title }: Pick<Movie, 'title'>): string {
  return title.toLowerCase().replace(/\s+/g, '-');
}

/**
 * Converts the API movie format to the Movie model format.
 */
function toMovieArray(movies: ApiServiceMovie[]): Movie[] {
  return movies.map(
    (movie) =>
      ({
        id: createId({ title: movie.title }),
        country: movie.country,
        direction: movie.direction,
        duration: movie.duration,
        genre: movie.genre,
        year: movie.release_year,
        title: movie.title,
      }) satisfies Movie,
  );
}
