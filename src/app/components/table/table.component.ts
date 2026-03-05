import {
  ChangeDetectionStrategy,
  Component,
  input,
  ViewChild,
  effect,
  AfterViewInit,
  output,
} from '@angular/core';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Movie } from '../../models/movies.model';

@Component({
  selector: 'app-table',
  imports: [
    MatTableModule,
    MatSortModule,
    MatChipsModule,
    MatProgressBarModule,
  ],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent implements AfterViewInit {
  movieSelected = output<Movie>();
  data = input<Movie[]>([]);
  isLoading = input(false);
  displayedColumns = input([
    'title',
    'country',
    'year',
    'genre',
    'duration',
    'direction',
    'id',
  ]);
  dataSource = new MatTableDataSource<Movie>([]);
  @ViewChild(MatSort) sort!: MatSort;

  constructor() {
    effect(() => {
      this.dataSource.data = this.data();
    });
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  selectMovie(movie: Movie) {
    this.movieSelected.emit(movie);
  }
}
