import { createFeatureSelector, createSelector } from '@ngrx/store';
import { selectAllCourses } from '../course/course.selectors';
import { EnrollmentState } from './enrollment.state';

export const selectEnrollmentState = createFeatureSelector<EnrollmentState>('enrollment');
export const selectEnrolledIds = createSelector(selectEnrollmentState, (state) => state.enrolledCourseIds);
export const selectEnrolledCourses = createSelector(
  selectAllCourses,
  selectEnrolledIds,
  (courses, enrolledCourseIds) => courses.filter((course) => enrolledCourseIds.includes(course.id))
);
export const selectIsCourseEnrolled = (courseId: number) => createSelector(selectEnrolledIds, (ids) => ids.includes(courseId));
