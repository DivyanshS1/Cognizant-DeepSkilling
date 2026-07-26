import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Observable, catchError, map, of, shareReplay } from 'rxjs';
import { CourseService } from '../../services/course.service';

@Component({ selector: 'app-course-summary-widget', standalone: true, imports: [AsyncPipe], templateUrl: './course-summary-widget.html' })
export class CourseSummaryWidget {
  private readonly courseService = inject(CourseService);
  readonly courseCount$: Observable<number> = this.courseService.getCourses().pipe(map((courses) => courses.length), catchError(() => of(0)), shareReplay({ bufferSize: 1, refCount: true }));
}
