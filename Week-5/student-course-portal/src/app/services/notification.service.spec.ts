import { TestBed } from '@angular/core/testing';
import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  let service: NotificationService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [NotificationService] });
    service = TestBed.inject(NotificationService);
  });

  it('should start with no messages', () => {
    expect(service.getMessages()).toEqual([]);
  });

  it('should add messages when notify is called', () => {
    service.notify('first');
    expect(service.getMessages()).toEqual(['first']);
    service.notify('second');
    expect(service.getMessages()).toEqual(['first', 'second']);
  });
});
