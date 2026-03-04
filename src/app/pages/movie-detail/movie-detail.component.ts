import { Component, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIcon } from '@angular/material/icon';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MoviesService } from '../../services/movies.service';
import { Movie } from '../../models/movies.model';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-movie-detail',
  imports: [
    MatIcon,
    RouterLink,
    MatListModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatChipsModule,
  ],
  templateUrl: './movie-detail.component.html',
  styleUrl: './movie-detail.component.scss',
  standalone: true,
})
export class MovieDetailComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private moviesService = inject(MoviesService);

  movie = signal<Movie | undefined>(undefined);
  isLoading = toSignal(this.moviesService.isLoading$);

  ngOnInit() {
    const movieId = this.activatedRoute.snapshot.paramMap.get('id');
    this.moviesService.getMovies().subscribe((movies) => {
      this.movie.set(movies.find((m) => m.id === movieId));
    });
  }
}
