import { TestBed } from '@angular/core/testing';
import { firstValueFrom, Subject, of, throwError } from 'rxjs';
import { take } from 'rxjs/operators';
import { provideMockActions } from '@ngrx/effects/testing';
import { vi, describe, beforeEach, afterEach, it, expect } from 'vitest';

import { CourseEffects } from './course.effects';
import { CourseService } from '../../services/course.service';
import { Course } from '../../models/course.model';
import {
  loadCourses,
  loadCoursesSuccess,
  loadCoursesFailure,
} from './course.actions';

describe('CourseEffects', () => {
  let actions$: Subject<any>;
  let effects: CourseEffects;

  let courseService: {
    getCourses: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    actions$ = new Subject();

    courseService = {
      getCourses: vi.fn(),
    };

    TestBed.configureTestingModule({
      providers: [
        CourseEffects,
        provideMockActions(() => actions$),
        {
          provide: CourseService,
          useValue: courseService,
        },
      ],
    });

    effects = TestBed.inject(CourseEffects);
  });

  afterEach(() => {
    actions$.complete();
    vi.clearAllMocks();
  });

  it('should dispatch loadCoursesSuccess when getCourses succeeds', async () => {
    const courses: Course[] = [
      {
        id: 1,
        name: 'Test',
        code: 'T101',
        credits: 1,
        gradeStatus: 'pending',
      },
    ];

    courseService.getCourses.mockReturnValue(of(courses));

    const resultPromise = firstValueFrom(
      effects.loadCourses$.pipe(take(1))
    );

    actions$.next(loadCourses());

    await expect(resultPromise).resolves.toEqual(
      loadCoursesSuccess({ courses })
    );
  });

  it('should dispatch loadCoursesFailure when getCourses errors', async () => {
    courseService.getCourses.mockReturnValue(
      throwError(() => new Error('network'))
    );

    const resultPromise = firstValueFrom(
      effects.loadCourses$.pipe(take(1))
    );

    actions$.next(loadCourses());

    await expect(resultPromise).resolves.toEqual(
      loadCoursesFailure({
        error: 'network',
      })
    );
  });
});