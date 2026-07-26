import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-notification', standalone: true, imports: [CommonModule],
  providers: [NotificationService], templateUrl: './notification.html'
})
export class Notification { readonly notificationService = inject(NotificationService); }
