import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CourseCard } from '../../components/course-card/course-card';
import { HighlightDirective } from '../../directives/highlight';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';

@Component({ selector: 'app-course-list', standalone: true, imports: [CommonModule, CourseCard, HighlightDirective], templateUrl: './course-list.html', styleUrl: './course-list.css' })
export class CourseList implements OnInit {
  readonly courses: readonly Course[];
  isLoading = true;
  constructor(courseService: CourseService) { this.courses = courseService.getCourses(); }
  ngOnInit(): void { setTimeout(() => { this.isLoading = false; }, 1500); }
  trackByCourseId(index: number, course: Course): number { return course.id; }
}
