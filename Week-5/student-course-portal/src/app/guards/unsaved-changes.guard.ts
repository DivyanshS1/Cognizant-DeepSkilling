import { CanDeactivateFn } from '@angular/router';

export interface CanLeaveEnrollmentForm { hasUnsavedChanges(): boolean; }

// This guard asks for confirmation only when the enrollment form has unsubmitted edits.
export const unsavedChangesGuard: CanDeactivateFn<CanLeaveEnrollmentForm> = (component) =>
  !component.hasUnsavedChanges() || window.confirm('You have unsaved changes. Leave this page?');
