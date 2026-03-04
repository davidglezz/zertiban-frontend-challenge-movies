import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { MovieDetailComponent } from './movie-detail.component';
import { MoviesService } from '../../services/movies.service';
import { Movie } from '../../models/movies.model';

describe('MovieDetailComponent', () => {
  let component: MovieDetailComponent;
  let fixture: ComponentFixture<MovieDetailComponent>;
  let moviesService: jasmine.SpyObj<MoviesService>;
  let router: jasmine.SpyObj<Router>;

  const mockMovie: Movie = {
    id: '1',
    title: 'The Matrix',
    year: 1999,
    country: 'USA',
    duration: 136,
    direction: 'Wachowski',
    genre: ['Action', 'Sci-Fi'],
  };

  beforeEach(async () => {
    const moviesServiceSpy = jasmine.createSpyObj('MoviesService', [
      'getMovies',
      'addMovie',
      'updateMovie',
      'deleteMovie',
    ]);
    moviesServiceSpy.isLoading$ = of(false);
    moviesServiceSpy.getMovies.and.returnValue(of([mockMovie]));

    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [MovieDetailComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => '1',
              },
            },
          },
        },
        {
          provide: MoviesService,
          useValue: moviesServiceSpy,
        },
        {
          provide: Router,
          useValue: routerSpy,
        },
      ],
    }).compileComponents();

    moviesService = TestBed.inject(MoviesService) as jasmine.SpyObj<MoviesService>;
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    fixture = TestBed.createComponent(MovieDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display movie data', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement;

    expect(compiled.textContent).toContain('The Matrix');
    expect(compiled.textContent).toContain('1999');
    expect(compiled.textContent).toContain('USA');
    expect(compiled.textContent).toContain('136');
    expect(compiled.textContent).toContain('Wachowski');
    expect(compiled.textContent).toContain('Action');
    expect(compiled.textContent).toContain('Sci-Fi');
    expect(compiled.textContent).toContain('1');
  });
});
