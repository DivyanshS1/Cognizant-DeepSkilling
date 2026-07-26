import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Notification } from './components/notification/notification';
import { LoadingSpinner } from './components/loading-spinner/loading-spinner';
import { NotificationService } from './services/notification.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Notification, LoadingSpinner, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App { readonly notificationMessages$ = inject(NotificationService).messages$; }
