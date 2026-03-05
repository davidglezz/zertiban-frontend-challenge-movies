import { Injectable } from '@angular/core';
import { Movie } from '../models/movies.model';

const STORAGE_KEY = 'movies';

@Injectable({
  providedIn: 'root',
})
export class LocalDbService {
  async saveMovie(movie: Movie): Promise<void> {
    const movies = this.getMoviesSync();
    const index = movies.findIndex((m) => m.id === movie.id);
    if (index !== -1) {
      movies[index] = movie;
    } else {
      movies.push(movie);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  }

  async getMovies(): Promise<Movie[]> {
    return this.getMoviesSync();
  }

  async deleteMovie(id: string): Promise<void> {
    const movies = this.getMoviesSync().filter((m) => m.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  }

  async clear(): Promise<void> {
    localStorage.removeItem(STORAGE_KEY);
  }

  private getMoviesSync(): Movie[] {
    try {
      const serializedData = localStorage.getItem(STORAGE_KEY);
      const data = serializedData ? JSON.parse(serializedData) : [];
      return Array.isArray(data) ? data : [];
    } catch {
      // Error reading movies from localStorage. Clearing corrupted data.
      localStorage.removeItem(STORAGE_KEY);
      return [];
    }
  }
}
