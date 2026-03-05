import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { AsyncPipe } from '@angular/common';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { getCountries } from '../../utils/intl';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { Movie } from '../../models/movies.model';

@Component({
  selector: 'app-add-movie-dialog',
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatButtonModule,
    MatAutocompleteModule,
    AsyncPipe,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatDialogClose,
  ],
  templateUrl: './add-movie-dialog.component.html',
  styleUrl: './add-movie-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AddMovieDialogComponent {
  private dialogRef = inject(MatDialogRef<AddMovieDialogComponent, Movie>);
  movieForm = new FormGroup({
    country: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    direction: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    duration: new FormControl(120, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)],
    }),
    genre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    year: new FormControl(new Date().getFullYear(), {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.min(1888),
        Validators.max(new Date().getFullYear()),
      ],
    }),
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });
  countries: string[] = getCountries('es');
  filteredCountries: Observable<string[]>;
  constructor() {
    this.filteredCountries = this.movieForm.get('country')!.valueChanges.pipe(
      startWith(''),
      map((value) => this.filterCountries(value || '')),
    );
  }

  save() {
    if (this.movieForm.invalid) {
      this.movieForm.markAllAsTouched();
      return;
    }
    const formValue = this.movieForm.getRawValue();
    const movieData: Movie = {
      ...formValue,
      id: '',
      genre: formValue.genre
        .split(',')
        .map((g) => g.trim())
        .filter(Boolean),
    };
    this.dialogRef.close(movieData);
  }

  invalidField(fieldName: string): boolean {
    const field = this.movieForm.get(fieldName);
    return !!field && field.invalid && (field.dirty || field.touched);
  }

  private filterCountries(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.countries.filter((country) =>
      country.toLowerCase().includes(filterValue),
    );
  }
}
