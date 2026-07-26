import { AsyncPipe, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { LoadingService } from '../../services/loading.service';

@Component({ selector: 'app-loading-spinner', standalone: true, imports: [AsyncPipe, NgIf], templateUrl: './loading-spinner.html', styleUrl: './loading-spinner.css' })
export class LoadingSpinner {
  readonly isLoading$ = inject(LoadingService).isLoading$;
}
