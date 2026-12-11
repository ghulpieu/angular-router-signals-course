import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';

import { featureFlagGuard } from './feature-flag-guard';

describe('featureFlagGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => featureFlagGuard('test-feature-flag')(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
