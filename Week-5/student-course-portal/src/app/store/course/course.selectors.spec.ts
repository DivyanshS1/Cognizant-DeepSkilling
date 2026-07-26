import { CourseState } from './course.state';
import { selectAllCourses, selectCourseState, selectCoursesError, selectCoursesLoading } from './course.selectors';

describe('Course selectors', () => {
  const courseState: CourseState = {
    courses: [
      { id: 1, name: 'Math', code: 'M101', credits: 3, gradeStatus: 'passed' },
      { id: 2, name: 'History', code: 'H101', credits: 4, gradeStatus: 'failed' }
    ],
    loading: true,
    error: 'oops'
  };
  const state = { course: courseState } as any;

  it('should select course feature state', () => {
    expect(selectCourseState(state)).toBe(courseState);
  });

  it('should select all courses', () => {
    expect(selectAllCourses(state)).toEqual(courseState.courses);
  });

  it('should select loading flag', () => {
    expect(selectCoursesLoading(state)).toBe(true);
  });

  it('should select error message', () => {
    expect(selectCoursesError(state)).toBe('oops');
  });
});
