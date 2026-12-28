import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router, UrlTree } from '@angular/router';

import { AuthService } from './auth-service';

const checkAuthenticated = (): true | UrlTree => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn()) return true;

  return router.parseUrl('/login');
};

export const authGuard: CanActivateFn = () => checkAuthenticated();
export const authGuardChild: CanActivateChildFn = () => checkAuthenticated();
