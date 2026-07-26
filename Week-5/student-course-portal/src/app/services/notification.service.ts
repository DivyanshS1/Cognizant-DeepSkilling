import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly messages: string[] = [];
  notify(message: string): void { this.messages.push(message); }
  getMessages(): readonly string[] { return this.messages; }
}
