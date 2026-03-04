import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef } from '@angular/material/dialog';

import { AddMovieDialogComponent } from './add-movie-dialog.component';
import { Movie } from '../../models/movies.model';

const testMovie: Movie = {
  id: '',
  title: 'The Matrix',
  direction: 'Lana Wachowski, Lilly Wachowski',
  genre: ['Action', 'Sci-Fi', 'Thriller'],
  country: 'USA',
  year: 1999,
  duration: 136,
};

const filledMovieForm = {
  ...testMovie,
  id: '',
  genre: testMovie.genre.join(', '),
};

describe('AddMovieDialogComponent', () => {
  let component: AddMovieDialogComponent;
  let fixture: ComponentFixture<AddMovieDialogComponent>;
  let mockDialogRef: jasmine.SpyObj<
    MatDialogRef<AddMovieDialogComponent, Movie>
  >;

  beforeEach(async () => {
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      imports: [AddMovieDialogComponent],
      providers: [
        {
          provide: MatDialogRef,
          useValue: mockDialogRef,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AddMovieDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should validate the form', () => {
    const form = component.movieForm;

    // Form should be invalid when empty
    expect(form.valid).toBeFalsy();

    // Fill in required fields
    form.patchValue(filledMovieForm);

    // Form should be valid when all required fields are filled
    expect(form.valid).toBeTruthy();

    // Form should be invalid if title is removed
    form.patchValue({ title: '' });
    expect(form.valid).toBeFalsy();
  });

  it('should save movie when form is valid and close dialog', () => {
    const form = component.movieForm;

    // Fill in required fields
    form.patchValue(filledMovieForm);

    // Call save method
    component.save();

    // Verify dialogRef.close was called with the correct movie data
    expect(mockDialogRef.close).toHaveBeenCalledWith(
      jasmine.objectContaining(testMovie),
    );
  });

  it('should not close dialog when form is invalid', () => {
    // Leave form empty (invalid)
    component.save();

    // Verify dialogRef.close was not called
    expect(mockDialogRef.close).not.toHaveBeenCalled();

    // Verify that form fields were marked as touched
    expect(component.movieForm.touched).toBeTruthy();
  });
});
