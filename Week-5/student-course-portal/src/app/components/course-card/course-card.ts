import { CommonModule } from '@angular/common';
import { Component, Input, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Course } from '../../models/course.model';
import { CreditLabelPipe } from '../../pipes/credit-label-pipe';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({
  selector: 'app-course-card', standalone: true, imports: [CommonModule, CreditLabelPipe],
  templateUrl: './course-card.html', styleUrl: './course-card.css'
})
export class CourseCard {
  private readonly enrollmentService = inject(EnrollmentService);
  private readonly router = inject(Router);
  @Input({ required: true }) course!: Course;
  isExpanded = false;

  get cardClasses(): Record<string, boolean> {
    return { 'card--enrolled': this.isEnrolled, 'card--full': this.course.credits >= 4, expanded: this.isExpanded };
  }
  get borderColour(): string {
    switch (this.course.gradeStatus) { case 'passed': return 'green'; case 'failed': return 'red'; default: return 'grey'; }
  }
  get isEnrolled(): boolean { return this.enrollmentService.isEnrolled(this.course.id); }
  toggleDetails(): void { this.isExpanded = !this.isExpanded; }
  toggleEnrollment(): void {
    if (this.isEnrolled) this.enrollmentService.unenroll(this.course.id);
    else this.enrollmentService.enroll(this.course.id);
  }
  openDetails(): void { this.router.navigate(['/courses', this.course.id], { queryParams: { source: 'course-list' } }); }
}
