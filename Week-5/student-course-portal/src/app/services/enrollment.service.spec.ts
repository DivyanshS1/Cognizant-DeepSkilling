import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EnrollmentService } from './enrollment.service';
import { CourseService } from './course.service';
import { of } from 'rxjs';

describe('EnrollmentService', () => {
  let service: EnrollmentService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    const courseSpy = { getCourseById: (id: number) => of({ id, name: 'c', code: 'C', credits: 1 }) };

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [{ provide: CourseService, useValue: courseSpy }, EnrollmentService]
    });

    service = TestBed.inject(EnrollmentService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should enroll a student (POST)', () => {
    const courseId = 2;
    const mockResponse = { id: 10, studentId: 1, courseId, enrolledOn: '2026-01-01' };

    return new Promise<void>((resolve) => {
      service.enroll(courseId).subscribe((res) => {
        expect(res.id).toBe(10);
        resolve();
      });

      const req = httpMock.expectOne('http://localhost:3000/enrollments');
      expect(req.request.method).toBe('POST');
      req.flush(mockResponse);
    });
  });

  it('should unenroll when enrollment exists (DELETE)', () => {
    const courseId = 3;

    return new Promise<void>((resolve) => {
      service.unenroll(courseId).subscribe(() => {
        resolve();
      });

      const getReq = httpMock.expectOne((r) => r.url === 'http://localhost:3000/enrollments' && r.params.has('studentId'));
      getReq.flush([{ id: 55, studentId: 1, courseId }]);

      const delReq = httpMock.expectOne('http://localhost:3000/enrollments/55');
      expect(delReq.request.method).toBe('DELETE');
      delReq.flush(null);
    });
  });

  it('should not delete when enrollment does not exist', () => {
    const courseId = 7;

    return new Promise<void>((resolve) => {
      service.unenroll(courseId).subscribe(() => {
        resolve();
      });

      const getReq = httpMock.expectOne((r) => r.url === 'http://localhost:3000/enrollments' && r.params.has('studentId'));
      getReq.flush([]);
    });
  });

  it('should return false when no enrollments are found', () => {
    const courseId = 4;
    return new Promise<void>((resolve) => {
      service.isEnrolled(courseId).subscribe((v) => {
        expect(v).toBe(false);
        resolve();
      });

      const req = httpMock.expectOne((r) => r.url === 'http://localhost:3000/enrollments' && r.params.has('studentId'));
      req.flush([]);
    });
  });

  it('should fetch enrolled courses by student enrollments', () => {
    const courseId1 = 11;
    const courseId2 = 12;

    return new Promise<void>((resolve) => {
      service.getEnrolledCourses().subscribe((courses) => {
        expect(courses.length).toBe(2);
        expect(courses[0].id).toBe(courseId1);
        expect(courses[1].id).toBe(courseId2);
        resolve();
      });

      const req = httpMock.expectOne((r) => r.url === 'http://localhost:3000/enrollments' && r.params.has('studentId'));
      req.flush([
        { id: 101, studentId: 1, courseId: courseId1 },
        { id: 102, studentId: 1, courseId: courseId2 }
      ]);
    });
  });

  it('should fetch enrolled students for a course', () => {
    const courseId = 5;

    return new Promise<void>((resolve) => {
      service.getEnrolledStudents(courseId).subscribe((students) => {
        expect(students.length).toBe(2);
        expect(students[0].id).toBe(1001);
        expect(students[1].id).toBe(1002);
        resolve();
      });

      const enrollmentReq = httpMock.expectOne((r) => r.url === 'http://localhost:3000/enrollments' && r.params.has('courseId'));
      enrollmentReq.flush([
        { id: 201, studentId: 1001, courseId },
        { id: 202, studentId: 1002, courseId }
      ]);

      const studentReq1 = httpMock.expectOne('http://localhost:3000/students/1001');
      expect(studentReq1.request.method).toBe('GET');
      studentReq1.flush({ id: 1001, name: 'Alice' });

      const studentReq2 = httpMock.expectOne('http://localhost:3000/students/1002');
      expect(studentReq2.request.method).toBe('GET');
      studentReq2.flush({ id: 1002, name: 'Bob' });
    });
  });
});
