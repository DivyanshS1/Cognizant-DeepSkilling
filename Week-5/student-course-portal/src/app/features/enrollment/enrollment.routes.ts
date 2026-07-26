import { Routes } from '@angular/router';
import { authGuard } from '../../guards/auth.guard';
import { unsavedChangesGuard } from '../../guards/unsaved-changes.guard';
import { EnrollmentForm } from '../../pages/enrollment-form/enrollment-form';
import { ReactiveEnrollmentForm } from '../../pages/reactive-enrollment-form/reactive-enrollment-form';

export const enrollmentRoutes: Routes = [{ path: '', canActivate: [authGuard], children: [
  { path: '', component: EnrollmentForm, canDeactivate: [unsavedChangesGuard] },
  { path: 'reactive', component: ReactiveEnrollmentForm }
] }];
