import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { Movie } from '../models/movies.model';
import { ApiService } from '../api/api.service';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private api = inject(ApiService);
  additionalMovies: Movie[] = [
    // Example of an additional movie not present in the API data
    {
      id: this.createId({ title: 'Origen' }),
      country: 'Estados Unidos',
      direction: 'Christopher Nolan',
      duration: 148,
      genre: ['Ciencia ficción', 'Thriller', 'Intriga', 'Acción'],
      year: 2010,
      title: 'Origen',
    },
  ];

  public getMovies(): Observable<Movie[]> {
    return this.api.getData().pipe(
      map((data) =>
        data
          .map(
            (movie) =>
              ({
                id: this.createId({ title: movie.title }),
                country: movie.country,
                direction: movie.direction,
                duration: movie.duration,
                genre: movie.genre,
                year: movie.release_year,
                title: movie.title,
              }) satisfies Movie,
          )
          .concat(this.additionalMovies),
      ),
    );
  }

  public addMovie(movie: Movie) {
    this.additionalMovies.push({ ...movie, id: this.createId(movie) });
  }

  private createId({ title }: Pick<Movie, 'title'>): string {
    return title.toLowerCase().replace(/\s+/g, '-');
  }
}
