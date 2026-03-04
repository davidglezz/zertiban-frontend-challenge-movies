import { Component, inject, OnInit, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MoviesService } from '../../services/movies.service';
import { Movie } from '../../models/movies.model';

@Component({
  selector: 'app-movie-detail',
  imports: [MatIcon, RouterLink, MatListModule],
  templateUrl: './movie-detail.component.html',
  styleUrl: './movie-detail.component.scss',
  standalone: true,
})
export class MovieDetailComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private moviesService = inject(MoviesService);

  movie = signal<Movie | undefined>(undefined);

  ngOnInit() {
    const movieId = this.activatedRoute.snapshot.paramMap.get('id');
    this.moviesService.getMovies().subscribe((movies) => {
      this.movie.set(movies.find((m) => m.id === movieId));
    });
  }
}
