import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { skip } from 'rxjs/operators';
import { LoadingService } from './loading.service';

describe('LoadingService', () => {
  let service: LoadingService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [LoadingService] });
    service = TestBed.inject(LoadingService);
  });

  it('should start not loading', async () => {
    const v = await firstValueFrom(service.isLoading$);
    expect(v).toBe(false);
  });

  it('should show and hide loading correctly', async () => {
    const states: boolean[] = [];
    const sub = service.isLoading$.subscribe((v) => states.push(v));
    service.show();
    service.show();
    service.hide();
    service.hide();
    // wait a tick for emissions
    await Promise.resolve();
    expect(states[0]).toBe(false);
    expect(states[1]).toBe(true);
    sub.unsubscribe();
  });
});
