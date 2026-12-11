import { TestBed } from '@angular/core/testing';
import { CanDeactivateFn } from '@angular/router';

import { IConfirmRouteExit } from '../shared/confirm-dialog/confirm-route-exit';
import { confirmExitGuard } from './confirm-exit-guard';

describe('confirmExitGuard', () => {
  const executeGuard: CanDeactivateFn<IConfirmRouteExit> = (...guardParameters) =>
    TestBed.runInInjectionContext(() => confirmExitGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
