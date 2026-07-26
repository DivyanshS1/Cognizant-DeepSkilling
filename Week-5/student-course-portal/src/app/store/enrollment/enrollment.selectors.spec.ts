import { selectEnrolledCourses, selectEnrolledIds, selectEnrollmentState, selectIsCourseEnrolled } from './enrollment.selectors';

describe('Enrollment selectors', () => {
  const enrollmentState = { enrolledCourseIds: [1, 3] };
  const state = {
    course: [
      { id: 1, name: 'Math', code: 'M101', credits: 3, gradeStatus: 'passed' },
      { id: 2, name: 'History', code: 'H101', credits: 4, gradeStatus: 'failed' },
      { id: 3, name: 'Science', code: 'S101', credits: 2, gradeStatus: 'pending' }
    ],
    enrollment: enrollmentState
  } as any;

  it('should select enrollment feature state', () => {
    expect(selectEnrollmentState(state)).toBe(enrollmentState);
  });

  it('should select enrolled ids', () => {
    expect(selectEnrolledIds(state)).toEqual([1, 3]);
  });

  it('should select enrolled courses filtered by ids', () => {
    expect(selectEnrolledCourses(state)).toEqual([
      { id: 1, name: 'Math', code: 'M101', credits: 3, gradeStatus: 'passed' },
      { id: 3, name: 'Science', code: 'S101', credits: 2, gradeStatus: 'pending' }
    ]);
  });

  it('should tell if a course is enrolled', () => {
    expect(selectIsCourseEnrolled(1)(state)).toBe(true);
    expect(selectIsCourseEnrolled(2)(state)).toBe(false);
  });
});
