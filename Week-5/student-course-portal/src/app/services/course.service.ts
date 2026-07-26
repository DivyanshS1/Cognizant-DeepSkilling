import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, retry, tap } from 'rxjs';
import { Course } from '../models/course.model';
import { ApiErrorHandlerService } from './api-error-handler.service';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly http = inject(HttpClient);
  private readonly errorHandler = inject(ApiErrorHandlerService);
  private readonly apiUrl = 'http://localhost:3000/courses';

  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl).pipe(
      retry(2),
      // map keeps malformed records from reaching components.
      map((courses) => courses.filter((course) => this.isValidCourse(course))),
      // tap observes the response for diagnostics without changing the stream.
      tap((courses) => console.log('Courses API response:', courses)),
      catchError((error: HttpErrorResponse) => this.errorHandler.handle(error, 'courses'))
    );
  }

  getCourseById(id: number): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/${id}`).pipe(
      retry(2),
      tap((course) => console.log('Course API response:', course)),
      catchError((error: HttpErrorResponse) => this.errorHandler.handle(error, 'the course'))
    );
  }

  createCourse(course: Course): Observable<Course> {
    return this.http.post<Course>(this.apiUrl, course).pipe(catchError((error: HttpErrorResponse) => this.errorHandler.handle(error, 'the course')));
  }

  updateCourse(course: Course): Observable<Course> {
    return this.http.put<Course>(`${this.apiUrl}/${course.id}`, course).pipe(catchError((error: HttpErrorResponse) => this.errorHandler.handle(error, 'the course')));
  }

  deleteCourse(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(catchError((error: HttpErrorResponse) => this.errorHandler.handle(error, 'the course')));
  }

  private isValidCourse(course: Course): boolean {
    return Number.isInteger(course.id) && course.name.trim().length > 0 && course.code.trim().length > 0 && course.credits > 0;
  }
}
