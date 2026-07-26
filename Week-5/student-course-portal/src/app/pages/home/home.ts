import { AsyncPipe } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable, catchError, map, of, shareReplay } from 'rxjs';
import { CourseSummaryWidget } from '../../components/course-summary-widget/course-summary-widget';
import { CourseService } from '../../services/course.service';

@Component({ selector: 'app-home', standalone: true, imports: [FormsModule, CourseSummaryWidget, AsyncPipe], templateUrl: './home.html', styleUrl: './home.css' })
export class Home implements OnInit, OnDestroy {
  portalName = 'Student Course Portal';
  isPortalActive = true;
  message = '';
  searchTerm = '';
  readonly coursesAvailable$: Observable<number>;

  constructor(courseService: CourseService) {
    this.coursesAvailable$ = courseService.getCourses().pipe(map((courses) => courses.length), catchError(() => of(0)), shareReplay({ bufferSize: 1, refCount: true }));
  }
  ngOnInit(): void { console.log('HomeComponent initialised — courses loaded'); }
  ngOnDestroy(): void { console.log('HomeComponent destroyed'); }
  onEnrollClick(): void { this.message = 'Enrollment opened!'; }
}
