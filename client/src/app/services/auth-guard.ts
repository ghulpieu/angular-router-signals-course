import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, RedirectCommand, Router } from '@angular/router';

import { AuthService } from './auth-service';

export const authGuard: CanActivateFn = () => true;
export const authGuardChild: CanActivateChildFn = () => true;
