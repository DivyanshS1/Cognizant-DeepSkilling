import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { Course } from '../../models/course.model';
import { CreditLabelPipe } from '../../pipes/credit-label-pipe';
import { enrollInCourse, unenrollFromCourse } from '../../store/enrollment/enrollment.actions';
import { selectIsCourseEnrolled } from '../../store/enrollment/enrollment.selectors';

@Component({ selector: 'app-course-card', standalone: true, imports: [CommonModule, CreditLabelPipe], templateUrl: './course-card.html', styleUrl: './course-card.css' })
export class CourseCard {
  private readonly store = inject(Store);
  private readonly router = inject(Router);
  private courseValue!: Course;
  @Input({ required: true }) set course(course: Course) {
    this.courseValue = course;
    this.isEnrolled$ = this.store.select(selectIsCourseEnrolled(course.id));
  }
  get course(): Course { return this.courseValue; }

  isExpanded = false;
  isEnrolled$: Observable<boolean> = of(false);

  get borderColour(): string {
    switch (this.course.gradeStatus) { case 'passed': return 'green'; case 'failed': return 'red'; default: return 'grey'; }
  }
  toggleDetails(): void { this.isExpanded = !this.isExpanded; }
  enroll(): void { this.store.dispatch(enrollInCourse({ courseId: this.course.id })); }
  unenroll(): void { this.store.dispatch(unenrollFromCourse({ courseId: this.course.id })); }
  openDetails(): void { void this.router.navigate(['/courses', this.course.id], { queryParams: { source: 'course-list' } }); }
}
