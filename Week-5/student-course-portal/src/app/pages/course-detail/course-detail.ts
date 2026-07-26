import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, catchError, map, of, shareReplay, switchMap } from 'rxjs';
import { Course } from '../../models/course.model';
import { Student } from '../../models/student.model';
import { CourseService } from '../../services/course.service';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({ selector: 'app-course-detail', standalone: true, imports: [CommonModule, RouterLink, AsyncPipe], templateUrl: './course-detail.html' })
export class CourseDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly courseService = inject(CourseService);
  private readonly enrollmentService = inject(EnrollmentService);
  readonly source = this.route.snapshot.queryParamMap.get('source');
  readonly course$: Observable<Course | undefined> = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    switchMap((id) => this.courseService.getCourseById(id)),
    catchError(() => of(undefined)),
    shareReplay({ bufferSize: 1, refCount: true })
  );
  readonly enrolledStudents$: Observable<Student[]> = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    // switchMap cancels the previous API call if the user selects another course first.
    switchMap((id) => this.enrollmentService.getEnrolledStudents(id)),
    catchError(() => of([])),
    shareReplay({ bufferSize: 1, refCount: true })
  );
}
