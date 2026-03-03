import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { Movie } from '../models/movies.model';
import { ApiService } from '../api/api.service';

@Injectable({
  providedIn: 'root',
})
export class MoviesService {
  private api = inject(ApiService);
  public getMovies(): Observable<Movie[]> {
    return this.api.getData().pipe(
      map((data) =>
        data.map(
          (movie) =>
            ({
              id: movie.title.toLowerCase().replace(/\s+/g, '-'),
              country: movie.country,
              direction: movie.direction,
              duration: movie.duration,
              genre: movie.genre,
              year: movie.release_year,
              title: movie.title,
            }) satisfies Movie,
        ),
      ),
    );
  }
}
