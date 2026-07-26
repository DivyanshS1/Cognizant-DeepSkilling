import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Course } from '../../models/course.model';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({ selector: 'app-student-profile', imports: [CommonModule], templateUrl: './student-profile.html', styleUrl: './student-profile.css' })
export class StudentProfile {
  constructor(private readonly enrollmentService: EnrollmentService) {}
  get enrolledCourses(): Course[] { return this.enrollmentService.getEnrolledCourses(); }
}
