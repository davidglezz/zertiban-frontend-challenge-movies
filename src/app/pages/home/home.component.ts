import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
} from '@angular/core';
import { TableComponent } from '../../components/table/table.component';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialog } from '@angular/material/dialog';
import { AddMovieDialogComponent } from '../../components/add-movie/add-movie-dialog.component';
import { MoviesService } from '../../services/movies.service';
import { Movie } from '../../models/movies.model';
@Component({
  selector: 'app-home',
  imports: [TableComponent, MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  constructor(
    private moviesService: MoviesService,
    private dialog: MatDialog,
    private cdRef: ChangeDetectorRef,
  ) {}
  openAddMovieDialog() {
    const dialogRef = this.dialog.open(AddMovieDialogComponent);
    dialogRef.afterClosed().subscribe((data: Movie) => {
      if (!data) return;
      this.moviesService.addMovie(data);
      // this.moviesService.refreshMovies();
      this.cdRef.detectChanges();
    });
  }
}
