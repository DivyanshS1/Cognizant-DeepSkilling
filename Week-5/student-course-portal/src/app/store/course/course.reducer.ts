import { createReducer, on } from '@ngrx/store';
import { loadCourses, loadCoursesFailure, loadCoursesSuccess } from './course.actions';
import { initialCourseState } from './course.state';

export const courseReducer = createReducer(
  initialCourseState,
  on(loadCourses, (state) => ({ ...state, loading: true, error: null })),
  on(loadCoursesSuccess, (state, { courses }) => ({ ...state, courses, loading: false })),
  on(loadCoursesFailure, (state, { error }) => ({ ...state, error, loading: false }))
);
