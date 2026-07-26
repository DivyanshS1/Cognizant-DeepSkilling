import { createReducer, on } from '@ngrx/store';
import { enrollInCourse, setEnrolledCourses, unenrollFromCourse } from './enrollment.actions';
import { initialEnrollmentState } from './enrollment.state';

export const enrollmentReducer = createReducer(
  initialEnrollmentState,
  on(setEnrolledCourses, (state, { courseIds }) => ({ ...state, enrolledCourseIds: courseIds })),
  on(enrollInCourse, (state, { courseId }) => state.enrolledCourseIds.includes(courseId) ? state : { ...state, enrolledCourseIds: [...state.enrolledCourseIds, courseId] }),
  on(unenrollFromCourse, (state, { courseId }) => ({ ...state, enrolledCourseIds: state.enrolledCourseIds.filter((id) => id !== courseId) }))
);
