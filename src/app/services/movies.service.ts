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

  private movies$ = new BehaviorSubject<Movie[]>([]);
  private isLoading$ = new BehaviorSubject<boolean>(false);
  private hasError$ = new BehaviorSubject<boolean>(false);

  constructor() {
    this.updateMovies();
  }

  public getMovies(): Observable<Movie[]> {
    return this.movies$;
  }

  public isLoading(): Observable<boolean> {
    return this.isLoading$;
  }

  public hasError(): Observable<boolean> {
    return this.hasError$;
  }

  public updateMovies() {
    this.isLoading$.next(true);
    this.hasError$.next(false);
    forkJoin({
      api: this.api.getData().pipe(
        catchError(() => {
          this.hasError$.next(true);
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
    const movieWithId: Movie = { ...movie, id: createId(movie) };
    // Optimistic update
    this.movies$.next([...this.movies$.getValue(), movieWithId]);
    // Persist to local storage
    await this.localDb.saveMovie(movieWithId);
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
