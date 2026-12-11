import { CanMatchFn } from '@angular/router';

export const canLoadAuthGuard: CanMatchFn = (_route, _segments) => {
  return true;
};
