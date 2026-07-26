import { AsyncPipe, CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Observable, catchError, of, shareReplay } from 'rxjs';
import { Course } from '../../models/course.model';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({ selector: 'app-student-profile', imports: [CommonModule, AsyncPipe], templateUrl: './student-profile.html', styleUrl: './student-profile.css' })
export class StudentProfile {
  readonly enrolledCourses$: Observable<Course[]>;
  constructor(enrollmentService: EnrollmentService) {
    this.enrolledCourses$ = enrollmentService.getEnrolledCourses().pipe(catchError(() => of([])), shareReplay({ bufferSize: 1, refCount: true }));
  }
}
