import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { CourseCard } from './course-card';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';

describe('CourseCard', () => {
  let component: CourseCard;
  let fixture: ComponentFixture<CourseCard>;
  let storeMock: any;
  let routerMock: any;

  const sampleCourse = { id: 1, name: 'Intro to Testing', code: 'C101', credits: 3, gradeStatus: 'pending' } as any;

  beforeEach(async () => {
    let lastDispatch: any = null;
    storeMock = { select: () => of(false), dispatch: (action: any) => { lastDispatch = action; }, _getLast: () => lastDispatch };
    let lastNavigate: any = null;
    routerMock = { navigate: (...args: any[]) => { lastNavigate = args; }, _getLast: () => lastNavigate };

    await TestBed.configureTestingModule({
      imports: [CourseCard],
      providers: [{ provide: Store, useValue: storeMock }, { provide: Router, useValue: routerMock }]
    }).compileComponents();

    fixture = TestBed.createComponent(CourseCard);
    component = fixture.componentInstance;
    // set input
    component.course = sampleCourse;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render course name, code and credits', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent).toContain('Intro to Testing');
    expect(compiled.querySelector('p')?.textContent).toContain('C101');
    expect(compiled.querySelector('p')?.textContent).toContain('3 Credits');
  });

  it('should toggle details when button clicked', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const toggleBtn = compiled.querySelector('button') as HTMLButtonElement;
    expect(component.isExpanded).toBe(false);
    toggleBtn.click();
    fixture.detectChanges();
    expect(component.isExpanded).toBe(true);
    expect(compiled.querySelector('.course-details')).toBeTruthy();
  });

  it('should dispatch enroll action when enroll clicked', () => {
    // ensure not enrolled
    storeMock.select = () => of(false);
    component.course = sampleCourse;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const enrollBtn = Array.from(compiled.querySelectorAll('button')).find((b) => b.textContent?.trim() === 'Enroll') as HTMLButtonElement;
    expect(enrollBtn).toBeTruthy();
    enrollBtn.click();
    const action = storeMock._getLast();
    expect(action).toBeTruthy();
    expect(action.type).toBe('[Enrollment] Enroll In Course');
  });

  it('should dispatch unenroll action when unenroll clicked', () => {
    // simulate enrolled
    storeMock.select = () => of(true);
    component.course = sampleCourse;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const unenrollBtn = Array.from(compiled.querySelectorAll('button')).find((b) => b.textContent?.trim() === 'Unenroll') as HTMLButtonElement;
    expect(unenrollBtn).toBeTruthy();
    unenrollBtn.click();
    const action2 = storeMock._getLast();
    expect(action2).toBeTruthy();
    expect(action2.type).toBe('[Enrollment] Unenroll From Course');
  });

  it('should navigate to details when View Details clicked', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const viewBtn = Array.from(compiled.querySelectorAll('button')).find((b) => b.textContent?.trim() === 'View Details') as HTMLButtonElement;
    expect(viewBtn).toBeTruthy();
    viewBtn.click();
    const nav = routerMock._getLast();
    expect(nav[0]).toEqual(['/courses', sampleCourse.id]);
    expect(nav[1]).toEqual({ queryParams: { source: 'course-list' } });
  });
});
