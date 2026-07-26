import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const router = inject(Router);
  const notificationService = inject(NotificationService);

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        notificationService.notify('Your session is not authorized.');
        void router.navigate(['/']);
      } else if (error.status === 500) {
        notificationService.notify('The server encountered an error. Please try again shortly.');
      }
      return throwError(() => error);
    })
  );
};
