import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CourseService } from './course.service';
import { ApiErrorHandlerService } from './api-error-handler.service';
import { throwError } from 'rxjs';

describe('CourseService', () => {
  let service: CourseService;
  let httpMock: HttpTestingController;
  let errorHandlerSpy: Partial<ApiErrorHandlerService>;
  let handleCalled: boolean;

  beforeEach(() => {
    handleCalled = false;
    errorHandlerSpy = { handle: () => { handleCalled = true; return throwError(() => new Error('handled')); } };

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [{ provide: ApiErrorHandlerService, useValue: errorHandlerSpy }, CourseService]
    });

    service = TestBed.inject(CourseService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should filter out invalid courses', () => {
    const mock = [
      { id: 1, name: 'Valid', code: 'C101', credits: 3 },
      { id: 'x', name: '', code: '', credits: 0 },
    ];

    return new Promise<void>((resolve) => {
      service.getCourses().subscribe((courses) => {
        expect(courses.length).toBe(1);
        expect(courses[0].name).toBe('Valid');
        resolve();
      });

      const req = httpMock.expectOne('http://localhost:3000/courses');
      expect(req.request.method).toBe('GET');
      req.flush(mock);
    });
  });

  it('should use error handler on HTTP error', () => {
    return new Promise<void>((resolve) => {
      service.getCourses().subscribe({ next: () => { throw new Error('expected error'); }, error: (err) => {
        expect(handleCalled).toBe(true);
        resolve();
      }});

      const req = httpMock.expectOne('http://localhost:3000/courses');
      req.error(new ErrorEvent('Network error'));
    });
  });
});
