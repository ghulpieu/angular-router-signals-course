import { inject } from '@angular/core';
import { CanDeactivateFn, Router } from '@angular/router';

import { ConfirmDialogService } from '../shared/confirm-dialog/confirm-dialog-service';
import { IConfirmRouteExit } from '../shared/confirm-dialog/confirm-route-exit';

export const confirmExitGuard: CanDeactivateFn<IConfirmRouteExit> = (component) => {
  const confirm = inject(ConfirmDialogService);
  const router = inject(Router);

  const info = router.currentNavigation()?.extras.info as { skipConfirm: boolean } | undefined;
  if (info?.skipConfirm) return true;

  if (!component.hasUnsavedChanges()) return true;

  return confirm.confirm('You have unsaved changes. Leave anyway?');
};
