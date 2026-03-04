import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableComponent } from './table.component';
import { Movie } from '../../models/movies.model';

describe('TableComponent', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show progress bar when loading is true', () => {
    // Set the loading input to true
    fixture.componentRef.setInput('isLoading', true);
    fixture.detectChanges();

    // Check that the progress bar is visible
    const progressBar = fixture.nativeElement.querySelector('mat-progress-bar');
    expect(progressBar).toBeTruthy();
  });

  it('should hide progress bar when loading is false', () => {
    // Set the loading input to false
    fixture.componentRef.setInput('isLoading', false);
    fixture.detectChanges();

    // Check that the progress bar is not visible
    const progressBar = fixture.nativeElement.querySelector('mat-progress-bar');
    expect(progressBar).toBeFalsy();
  });

  it('should render data in the table', () => {
    // Create mock movie data
    const mockMovies: Movie[] = [
      {
        id: '1',
        title: 'The Matrix',
        direction: 'Lana Wachowski, Lilly Wachowski',
        year: 1999,
        genre: ['Action', 'Sci-Fi'],
        duration: 136,
        country: 'USA',
      },
      {
        id: '2',
        title: 'Inception',
        direction: 'Christopher Nolan',
        year: 2010,
        genre: ['Action', 'Sci-Fi', 'Thriller'],
        duration: 148,
        country: 'USA',
      },
    ];

    // Set the data input
    fixture.componentRef.setInput('data', mockMovies);
    fixture.detectChanges();

    // Check that table rows are rendered (should have 2 data rows + 1 header row)
    const tableRows = fixture.nativeElement.querySelectorAll('table tbody tr');
    expect(tableRows.length).toBe(2);

    // Verify first row contains the first movie's title
    const firstRowText = tableRows[0].textContent;
    expect(firstRowText).toContain('The Matrix');

    // Verify second row contains the second movie's title
    const secondRowText = tableRows[1].textContent;
    expect(secondRowText).toContain('Inception');
  });
});
