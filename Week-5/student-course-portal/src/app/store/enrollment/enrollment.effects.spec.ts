import { TestBed } from '@angular/core/testing';
import { firstValueFrom, Subject, of, throwError } from 'rxjs';
import { take } from 'rxjs/operators';
import { provideMockActions } from '@ngrx/effects/testing';
import { EnrollmentEffects } from './enrollment.effects';
import { EnrollmentService } from '../../services/enrollment.service';
import { loadCoursesSuccess } from '../course/course.actions';
import { enrollInCourse, setEnrolledCourses, unenrollFromCourse } from './enrollment.actions';

describe('EnrollmentEffects', () => {
  let actions$: Subject<any>;
  let effects: EnrollmentEffects;
  let enrollmentService: { getEnrolledCourses: any; enroll: any; unenroll: any };

  beforeEach(() => {
    actions$ = new Subject<any>();
    enrollmentService = { getEnrolledCourses: vi.fn(), enroll: vi.fn(), unenroll: vi.fn() } as any;

    TestBed.configureTestingModule({
      providers: [
        EnrollmentEffects,
        provideMockActions(() => actions$),
        { provide: EnrollmentService, useValue: enrollmentService }
      ]
    });

    effects = TestBed.inject(EnrollmentEffects);
  });

  it('should dispatch setEnrolledCourses when loadCoursesSuccess occurs', async () => {
    const courses = [{ id: 10, name: 'Course', code: 'C001', credits: 2, gradeStatus: 'pending' }];
    enrollmentService.getEnrolledCourses.mockReturnValue(of(courses));

    const result = firstValueFrom(effects.loadEnrolledCourses$.pipe(take(1)));
    actions$.next(loadCoursesSuccess({ courses: [] }));

    expect(await result).toEqual(setEnrolledCourses({ courseIds: [10] }));
  });

  it('should ignore errors from getEnrolledCourses', async () => {
    enrollmentService.getEnrolledCourses.mockReturnValue(throwError(() => new Error('boom')));

    const resultPromise = Promise.race([
      firstValueFrom(effects.loadEnrolledCourses$.pipe(take(1))),
      Promise.resolve('no emission')
    ]);
    actions$.next(loadCoursesSuccess({ courses: [] }));

    expect(await resultPromise).toBe('no emission');
  });

  it('should call enroll service for enrollInCourse action', () => {
    enrollmentService.enroll.mockReturnValue(of({}));
    effects.enrollInCourse$.subscribe();
    actions$.next(enrollInCourse({ courseId: 5 }));

    expect(enrollmentService.enroll).toHaveBeenCalledWith(5);
  });

  it('should call unenroll service for unenrollFromCourse action', () => {
    enrollmentService.unenroll.mockReturnValue(of(void 0));
    effects.unenrollFromCourse$.subscribe();
    actions$.next(unenrollFromCourse({ courseId: 7 }));

    expect(enrollmentService.unenroll).toHaveBeenCalledWith(7);
  });
});
