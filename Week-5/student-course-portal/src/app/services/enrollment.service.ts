import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, forkJoin, map, of, switchMap, tap } from 'rxjs';
import { Course } from '../models/course.model';
import { Enrollment } from '../models/enrollment.model';
import { Student } from '../models/student.model';
import { ApiErrorHandlerService } from './api-error-handler.service';
import { CourseService } from './course.service';

@Injectable({ providedIn: 'root' })
export class EnrollmentService {
  private readonly http = inject(HttpClient);
  private readonly courseService = inject(CourseService);
  private readonly errorHandler = inject(ApiErrorHandlerService);
  private readonly apiUrl = 'http://localhost:3000';
  private readonly currentStudentId = 1;

  enroll(courseId: number): Observable<Enrollment> {
    const enrollment: Omit<Enrollment, 'id'> = { studentId: this.currentStudentId, courseId, enrolledOn: new Date().toISOString().slice(0, 10) };
    return this.http.post<Enrollment>(`${this.apiUrl}/enrollments`, enrollment).pipe(catchError((error: HttpErrorResponse) => this.errorHandler.handle(error, 'enrollment')));
  }

  unenroll(courseId: number): Observable<void> {
    return this.getEnrollmentsForCourse(courseId).pipe(
      switchMap((enrollments) => enrollments.length ? this.http.delete<void>(`${this.apiUrl}/enrollments/${enrollments[0].id}`) : of(void 0)),
      catchError((error: HttpErrorResponse) => this.errorHandler.handle(error, 'enrollment'))
    );
  }

  isEnrolled(courseId: number): Observable<boolean> {
    return this.getEnrollmentsForCourse(courseId).pipe(map((enrollments) => enrollments.length > 0));
  }

  getEnrolledCourses(): Observable<Course[]> {
    return this.getStudentEnrollments().pipe(
      switchMap((enrollments) => enrollments.length ? forkJoin(enrollments.map((enrollment) => this.courseService.getCourseById(enrollment.courseId))) : of([]))
    );
  }

  getEnrolledStudents(courseId: number): Observable<Student[]> {
    // switchMap cancels stale student requests when the selected course changes.
    return this.http.get<Enrollment[]>(`${this.apiUrl}/enrollments`, { params: new HttpParams().set('courseId', courseId) }).pipe(
      switchMap((enrollments) => enrollments.length ? forkJoin(enrollments.map((enrollment) => this.http.get<Student>(`${this.apiUrl}/students/${enrollment.studentId}`))) : of([])),
      tap((students) => console.log('Enrolled students API response:', students)),
      catchError((error: HttpErrorResponse) => this.errorHandler.handle(error, 'enrolled students'))
    );
  }

  private getStudentEnrollments(): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.apiUrl}/enrollments`, { params: new HttpParams().set('studentId', this.currentStudentId) });
  }

  private getEnrollmentsForCourse(courseId: number): Observable<Enrollment[]> {
    return this.http.get<Enrollment[]>(`${this.apiUrl}/enrollments`, { params: new HttpParams().set('studentId', this.currentStudentId).set('courseId', courseId) });
  }
}
