import { Service } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, of } from 'rxjs';

@Service()
export class CustomPreloadingStrategy implements PreloadingStrategy {
  preload(_route: Route, _load: () => Observable<unknown>): Observable<unknown> {
    return of(null);
  }
}
