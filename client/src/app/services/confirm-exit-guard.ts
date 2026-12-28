import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';

import { ConfirmDialogService } from '../shared/confirm-dialog/confirm-dialog-service';
import { IConfirmRouteExit } from '../shared/confirm-dialog/confirm-route-exit';

export const confirmExitGuard: CanDeactivateFn<IConfirmRouteExit> = (component) => {
  const confirm = inject(ConfirmDialogService);

  if (!component.hasUnsavedChanges()) return true;

  return confirm.confirm('You have unsaved changes. Leave anyway?');
};
