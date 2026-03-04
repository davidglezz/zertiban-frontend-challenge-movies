import {
  ChangeDetectionStrategy,
  Component,
  input,
  ViewChild,
  effect,
} from '@angular/core';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ApiService } from '../../api/api.service';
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
  data = input<Movie[]>([]);
  displayedColumns = input([
    'title',
    'country',
    'year',
    'genre',
    'duration',
    'direction',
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
}
