import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly courses: Course[] = [
    { id: 101, name: 'Angular', code: 'ANG201', credits: 4, gradeStatus: 'passed' },
    { id: 102, name: 'Java', code: 'JAVA301', credits: 3, gradeStatus: 'failed' },
    { id: 103, name: 'React', code: 'RE401', credits: 4, gradeStatus: 'pending' }
  ];

  getCourses(): readonly Course[] { return this.courses; }
  getCourseById(id: number): Course | undefined { return this.courses.find((course) => course.id === id); }

  addCourse(course: Course): void {
    if (!this.getCourseById(course.id)) this.courses.push(course);
  }
}
