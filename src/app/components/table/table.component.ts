import { ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import { MatSort, Sort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ApiService } from '../../api/api.service';
import { MoviesService } from '../../services/movies.service';
import { Movie } from '../../models/movies.model';

@Component({
  selector: 'app-table',
  imports: [MatTableModule, MatSortModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ApiService],
})
export class TableComponent {
  displayedColumns: string[] = [
    'title',
    'country',
    'year',
    'genre',
    'duration',
    'direction',
  ];
  dataSource = new MatTableDataSource<Movie>([]);
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private movieService: MoviesService) {
    this.movieService.getMovies().subscribe((data) => {
      this.dataSource.data = data;
    });
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }
}
