import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { ApiService } from './api.service';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), ApiService],
    });
    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch data', () => {
    const mockData = [
      {
        title: 'Test Movie',
        direction: 'Test Director',
        release_year: 2024,
        genre: ['Action'],
        country: 'USA',
        duration: 120,
      },
    ];

    service.getData().subscribe((data) => {
      expect(data).toBeTruthy();
      expect(Array.isArray(data)).toBeTrue();
      expect(data.length).toBe(1);
      expect(data[0].title).toBe('Test Movie');
    });

    const req = httpMock.expectOne('data.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockData);
  });
});
