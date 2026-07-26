import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { ApiErrorHandlerService } from './api-error-handler.service';
import { NotificationService } from './notification.service';
import { HttpErrorResponse } from '@angular/common/http';

describe('ApiErrorHandlerService', () => {
  let service: ApiErrorHandlerService;
  let notification: NotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [ApiErrorHandlerService, NotificationService] });
    service = TestBed.inject(ApiErrorHandlerService);
    notification = TestBed.inject(NotificationService);
  });

  it('should notify and throw a readable error for network failures (status 0)', async () => {
    const httpError = new HttpErrorResponse({ status: 0, statusText: 'Unknown' });
    try {
      await firstValueFrom(service.handle(httpError, 'courses'));
      throw new Error('Expected error to be thrown');
    } catch (err: any) {
      expect(notification.getMessages().length).toBeGreaterThan(0);
      expect(err.message).toContain('The course API is unavailable');
    }
  });

  it('should notify and throw a generic message for other statuses', async () => {
    const httpError = new HttpErrorResponse({ status: 500, statusText: 'Server' });
    try {
      await firstValueFrom(service.handle(httpError, 'the course'));
      throw new Error('Expected error to be thrown');
    } catch (err: any) {
      expect(notification.getMessages().length).toBeGreaterThan(0);
      expect(err.message).toContain('Unable to load the course');
    }
  });
});
