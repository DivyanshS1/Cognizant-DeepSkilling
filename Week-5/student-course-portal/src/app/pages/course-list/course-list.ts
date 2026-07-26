import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { CourseCard } from '../../components/course-card/course-card';
import { HighlightDirective } from '../../directives/highlight';
import { Course } from '../../models/course.model';
import { loadCourses } from '../../store/course/course.actions';
import { selectAllCourses, selectCoursesError, selectCoursesLoading } from '../../store/course/course.selectors';

@Component({ selector: 'app-course-list', standalone: true, imports: [CommonModule, CourseCard, HighlightDirective], templateUrl: './course-list.html', styleUrl: './course-list.css' })
export class CourseList {
  private readonly store = inject(Store);
  readonly courses$ = this.store.select(selectAllCourses);
  readonly isLoading$ = this.store.select(selectCoursesLoading);
  readonly errorMessage$ = this.store.select(selectCoursesError);

  ngOnInit(): void { this.store.dispatch(loadCourses()); }
  trackByCourseId(index: number, course: Course): number { return course.id; }
}
