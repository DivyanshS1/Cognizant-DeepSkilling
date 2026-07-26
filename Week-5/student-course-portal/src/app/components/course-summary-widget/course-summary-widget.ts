import { Component, inject } from '@angular/core';
import { CourseService } from '../../services/course.service';

@Component({ selector: 'app-course-summary-widget', standalone: true, templateUrl: './course-summary-widget.html' })
export class CourseSummaryWidget {
  // CourseService is root-scoped, so Home and this widget read the same shared instance.
  private readonly courseService = inject(CourseService);
  get courseCount(): number { return this.courseService.getCourses().length; }
}
