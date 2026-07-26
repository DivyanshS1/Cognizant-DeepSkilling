import { CommonModule } from '@angular/common';
import { Component, DestroyRef, Input, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { Observable, map } from 'rxjs';
import { Course } from '../../models/course.model';
import { CreditLabelPipe } from '../../pipes/credit-label-pipe';
import { EnrollmentService } from '../../services/enrollment.service';

@Component({ selector: 'app-course-card', standalone: true, imports: [CommonModule, CreditLabelPipe], templateUrl: './course-card.html', styleUrl: './course-card.css' })
export class CourseCard implements OnInit {
  private readonly enrollmentService = inject(EnrollmentService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  @Input({ required: true }) course!: Course;
  isExpanded = false;
  isEnrolled = false;

  get cardClasses(): Record<string, boolean> {
    return { 'card--enrolled': this.isEnrolled, 'card--full': this.course.credits >= 4, expanded: this.isExpanded };
  }
  get borderColour(): string {
    switch (this.course.gradeStatus) { case 'passed': return 'green'; case 'failed': return 'red'; default: return 'grey'; }
  }
  ngOnInit(): void { this.refreshEnrollmentState(); }
  toggleDetails(): void { this.isExpanded = !this.isExpanded; }
  toggleEnrollment(): void {
    const request$: Observable<void> = this.isEnrolled
      ? this.enrollmentService.unenroll(this.course.id)
      : this.enrollmentService.enroll(this.course.id).pipe(map(() => void 0));
    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({ next: () => this.refreshEnrollmentState() });
  }
  openDetails(): void { void this.router.navigate(['/courses', this.course.id], { queryParams: { source: 'course-list' } }); }

  private refreshEnrollmentState(): void {
    this.enrollmentService.isEnrolled(this.course.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({ next: (enrolled) => { this.isEnrolled = enrolled; } });
  }
}
