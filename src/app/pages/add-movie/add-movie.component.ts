import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';
import { AsyncPipe } from '@angular/common';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { getCountries } from '../../utils/intl';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-add-movie',
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatButtonModule,
    MatAutocompleteModule,
    AsyncPipe,
  ],
  templateUrl: './add-movie.component.html',
  styleUrl: './add-movie.component.scss',
})
export class AddMovieComponent {
  movieForm: FormGroup;
  countries: string[] = getCountries('es');
  filteredCountries: Observable<string[]>;
  constructor(
    private router: Router,
    private moviesService: MoviesService,
  ) {
    this.movieForm = new FormGroup({
      id: new FormControl(''),
      country: new FormControl(''),
      direction: new FormControl(''),
      duration: new FormControl(120),
      genre: new FormControl(''),
      year: new FormControl(new Date().getFullYear()),
      title: new FormControl(''),
    });

    this.filteredCountries = this.movieForm.get('country')!.valueChanges.pipe(
      startWith(''),
      map((value) => this.filterCountries(value || '')),
    );
  }

  onSubmit() {
    console.log(this.movieForm.value);
    this.moviesService.addMovie({
      ...this.movieForm.value,
      genre: this.movieForm.value.genre.split(',').map((g: string) => g.trim()),
    });
    this.router.navigate(['/']);
  }
  goBack() {
    this.router.navigate(['/']);
  }

  private filterCountries(value: string): string[] {
    const filterValue = value.toLowerCase();
    return this.countries.filter((country) =>
      country.toLowerCase().includes(filterValue),
    );
  }
}
