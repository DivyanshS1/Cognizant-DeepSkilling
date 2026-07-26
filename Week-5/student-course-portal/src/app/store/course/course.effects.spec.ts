import { TestBed } from '@angular/core/testing';
import { firstValueFrom, Subject, of, throwError } from 'rxjs';
import { take } from 'rxjs/operators';
import { provideMockActions } from '@ngrx/effects/testing';
import { CourseEffects } from './course.effects';
import { CourseService } from '../../services/course.service';
import { loadCourses, loadCoursesFailure, loadCoursesSuccess } from './course.actions';

describe('CourseEffects', () => {
  let actions$: Subject<any>;
  let effects: CourseEffects;
  let courseService: { getCourses: any };

  beforeEach(() => {
    actions$ = new Subject<any>();
    courseService = { getCourses: vi.fn() } as any;

    TestBed.configureTestingModule({
      providers: [
        CourseEffects,
        provideMockActions(() => actions$),
        { provide: CourseService, useValue: courseService }
      ]
    });

    effects = TestBed.inject(CourseEffects);
  });

  it('should dispatch loadCoursesSuccess when getCourses succeeds', async () => {
    const courses = [{ id: 1, name: 'Test', code: 'T101', credits: 1, gradeStatus: 'pending' }];
    courseService.getCourses.mockReturnValue(of(courses));

    const result = firstValueFrom(effects.loadCourses$.pipe(take(1)));
    actions$.next(loadCourses());

    expect(await result).toEqual(loadCoursesSuccess({ courses }));
  });

  it('should dispatch loadCoursesFailure when getCourses errors', async () => {
    courseService.getCourses.mockReturnValue(throwError(() => new Error('network')));

    const result = firstValueFrom(effects.loadCourses$.pipe(take(1)));
    actions$.next(loadCourses());

    expect(await result).toEqual(loadCoursesFailure({ error: 'network' }));
  });
});
