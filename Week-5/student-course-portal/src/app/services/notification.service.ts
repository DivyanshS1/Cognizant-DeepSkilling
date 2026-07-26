import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly messagesSubject = new BehaviorSubject<readonly string[]>([]);
  readonly messages$: Observable<readonly string[]> = this.messagesSubject.asObservable();

  notify(message: string): void { this.messagesSubject.next([...this.messagesSubject.value, message]); }
  getMessages(): readonly string[] { return this.messagesSubject.value; }
}
