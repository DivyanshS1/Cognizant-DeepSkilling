import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { EMPTY, catchError, ignoreElements, map, switchMap } from 'rxjs';
import { EnrollmentService } from '../../services/enrollment.service';
import { loadCoursesSuccess } from '../course/course.actions';
import { enrollInCourse, setEnrolledCourses, unenrollFromCourse } from './enrollment.actions';

@Injectable()
export class EnrollmentEffects {
  private readonly actions$ = inject(Actions);
  private readonly enrollmentService = inject(EnrollmentService);

  readonly loadEnrolledCourses$ = createEffect(() => this.actions$.pipe(
    ofType(loadCoursesSuccess),
    switchMap(() => this.enrollmentService.getEnrolledCourses().pipe(
      map((courses) => setEnrolledCourses({ courseIds: courses.map((course) => course.id) })),
      catchError(() => EMPTY)
    ))
  ));

  readonly enrollInCourse$ = createEffect(() => this.actions$.pipe(
    ofType(enrollInCourse),
    switchMap(({ courseId }) => this.enrollmentService.enroll(courseId).pipe(ignoreElements(), catchError(() => EMPTY)))
  ), { dispatch: false });

  readonly unenrollFromCourse$ = createEffect(() => this.actions$.pipe(
    ofType(unenrollFromCourse),
    switchMap(({ courseId }) => this.enrollmentService.unenroll(courseId).pipe(ignoreElements(), catchError(() => EMPTY)))
  ), { dispatch: false });
}
