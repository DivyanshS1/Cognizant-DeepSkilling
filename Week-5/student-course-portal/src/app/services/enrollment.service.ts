import { Injectable, inject } from '@angular/core';
import { Course } from '../models/course.model';
import { CourseService } from './course.service';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private readonly courseService = inject(CourseService);
  private readonly enrolledCourseIds = new Set<number>();

  enroll(courseId: number): void { if (this.courseService.getCourseById(courseId)) this.enrolledCourseIds.add(courseId); }
  unenroll(courseId: number): void { this.enrolledCourseIds.delete(courseId); }
  isEnrolled(courseId: number): boolean { return this.enrolledCourseIds.has(courseId); }
  getEnrolledCourses(): Course[] { return this.courseService.getCourses().filter((course) => this.enrolledCourseIds.has(course.id)); }
}
