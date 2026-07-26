import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadCourses } from '../../store/course/course.actions';
import { selectEnrolledCourses } from '../../store/enrollment/enrollment.selectors';

@Component({ selector: 'app-student-profile', imports: [CommonModule, AsyncPipe], templateUrl: './student-profile.html', styleUrl: './student-profile.css' })
export class StudentProfile implements OnInit {
  private readonly store = inject(Store);
  readonly enrolledCourses$ = this.store.select(selectEnrolledCourses);

  ngOnInit(): void { this.store.dispatch(loadCourses()); }
}
