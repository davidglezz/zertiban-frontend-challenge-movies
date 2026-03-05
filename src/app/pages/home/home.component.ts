import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TableComponent } from '../../components/table/table.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { AddMovieDialogComponent } from '../../components/add-movie/add-movie-dialog.component';
import { MoviesService } from '../../services/movies.service';
import { Movie } from '../../models/movies.model';
import { toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { AlertComponent } from '../../components/alert/alert.component';
@Component({
  selector: 'app-home',
  imports: [
    TableComponent,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    AlertComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  private moviesService = inject(MoviesService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  isLoading = toSignal(this.moviesService.isLoading(), { requireSync: true });
  movies = toSignal(this.moviesService.getMovies(), { requireSync: true });
  hasError = toSignal(this.moviesService.hasError(), { requireSync: true });
  openAddMovieDialog() {
    const dialogRef = this.dialog.open(AddMovieDialogComponent);
    dialogRef.afterClosed().subscribe(async (movie: Movie) => {
      if (!movie) return;
      await this.moviesService.addMovie(movie);
      this.snackBar.open('Película añadida con exito', '', {
        duration: 3000,
      });
    });
  }

  viewMovieDetail(movie: Movie) {
    this.router.navigate(['movie', movie.id]);
  }
}
