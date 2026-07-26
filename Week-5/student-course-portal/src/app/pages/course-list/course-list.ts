import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Observable, catchError, finalize, of, shareReplay, tap } from 'rxjs';
import { CourseCard } from '../../components/course-card/course-card';
import { HighlightDirective } from '../../directives/highlight';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';

@Component({ selector: 'app-course-list', standalone: true, imports: [CommonModule, CourseCard, HighlightDirective], templateUrl: './course-list.html', styleUrl: './course-list.css' })
export class CourseList {
  isLoading = true;
  errorMessage = '';
  readonly courses$: Observable<Course[]>;

  constructor(courseService: CourseService) {
    this.courses$ = courseService.getCourses().pipe(
      tap(() => { this.errorMessage = ''; }),
      catchError((error: Error) => { this.errorMessage = error.message; return of([]); }),
      finalize(() => { this.isLoading = false; }),
      shareReplay({ bufferSize: 1, refCount: true })
    );
  }

  trackByCourseId(index: number, course: Course): number { return course.id; }
}
