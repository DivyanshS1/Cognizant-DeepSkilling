import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';

@Component({ selector: 'app-course-detail', standalone: true, imports: [CommonModule, RouterLink], templateUrl: './course-detail.html' })
export class CourseDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly courseService = inject(CourseService);
  readonly course: Course | undefined;
  readonly source: string | null;
  constructor() {
    this.course = this.courseService.getCourseById(Number(this.route.snapshot.paramMap.get('id')));
    this.source = this.route.snapshot.queryParamMap.get('source');
  }
}
