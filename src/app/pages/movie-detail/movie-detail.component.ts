import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { MatIcon } from '@angular/material/icon';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MoviesService } from '../../services/movies.service';
import { Movie } from '../../models/movies.model';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { AlertComponent } from '../../components/alert/alert.component';

@Component({
  selector: 'app-movie-detail',
  imports: [
    MatIcon,
    RouterLink,
    MatListModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatChipsModule,
    AlertComponent,
  ],
  templateUrl: './movie-detail.component.html',
  styleUrl: './movie-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieDetailComponent {
  private activatedRoute = inject(ActivatedRoute);
  private moviesService = inject(MoviesService);

  movie = signal<Movie | undefined>(undefined);
  isLoading = toSignal(this.moviesService.isLoading(), { requireSync: true });

  constructor() {
    const movieId = this.activatedRoute.snapshot.paramMap.get('id');
    this.moviesService
      .getMovies()
      .pipe(takeUntilDestroyed())
      .subscribe((movies) => {
        this.movie.set(movies.find((m) => m.id === movieId));
      });
  }
}
