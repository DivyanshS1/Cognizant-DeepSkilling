import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { authInterceptor } from './interceptors/auth.interceptor';
import { errorInterceptor } from './interceptors/error.interceptor';
import { loadingInterceptor } from './interceptors/loading.interceptor';
import { routes } from './app.routes';
import { CourseEffects } from './store/course/course.effects';
import { courseReducer } from './store/course/course.reducer';
import { EnrollmentEffects } from './store/enrollment/enrollment.effects';
import { enrollmentReducer } from './store/enrollment/enrollment.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor, loadingInterceptor])),
    provideRouter(routes),
    provideStore({ course: courseReducer, enrollment: enrollmentReducer }),
    provideEffects(CourseEffects, EnrollmentEffects),
    provideStoreDevtools({ maxAge: 25, logOnly: false })
  ]
};
