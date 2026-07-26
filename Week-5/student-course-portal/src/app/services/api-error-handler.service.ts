import { Injectable, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { NotificationService } from './notification.service';
import { Observable, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiErrorHandlerService {
  private readonly notificationService = inject(NotificationService);

  handle(error: HttpErrorResponse, resource: string): Observable<never> {
    const message = error.status === 0
      ? 'The course API is unavailable. Start JSON Server and try again.'
      : `Unable to load ${resource}. Please try again.`;
    this.notificationService.notify(message);
    return throwError(() => new Error(message));
  }
}
