import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TableComponent } from '../../components/table/table.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialog } from '@angular/material/dialog';
import { AddMovieDialogComponent } from '../../components/add-movie/add-movie-dialog.component';
import { MoviesService } from '../../services/movies.service';
import { Movie } from '../../models/movies.model';
import { toSignal } from '@angular/core/rxjs-interop';
@Component({
  selector: 'app-home',
  imports: [TableComponent, MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  moviesService = inject(MoviesService);
  dialog = inject(MatDialog);
  isLoading = toSignal(this.moviesService.isLoading$, {
    requireSync: true,
  });
  movies = toSignal(this.moviesService.getMovies(), {
    requireSync: true,
  });
  openAddMovieDialog() {
    const dialogRef = this.dialog.open(AddMovieDialogComponent);
    dialogRef.afterClosed().subscribe((movie: Movie) => {
      if (!movie) return;
      this.moviesService.addMovie(movie);
    });
  }
}
