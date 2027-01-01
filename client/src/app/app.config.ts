import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { ApplicationConfig, inject } from '@angular/core';
import {
  NavigationError,
  provideRouter,
  RedirectCommand,
  Router,
  withComponentInputBinding,
  // withDebugTracing,
  withInMemoryScrolling,
  withNavigationErrorHandler,
  withPreloading,
  withRouterConfig,
  // withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';
import { CustomPreloadingStrategy } from './services/custom-preloading-strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(
      routes,
      // withDebugTracing(),
      withRouterConfig({
        //defaultQueryParamsHandling: 'merge',
        onSameUrlNavigation: 'reload',
        canceledNavigationResolution: 'computed',
        resolveNavigationPromiseOnError: true,
        urlUpdateStrategy: 'eager',
      }),
      withComponentInputBinding(),
      // withViewTransitions(),
      withPreloading(CustomPreloadingStrategy),
      withInMemoryScrolling({
        anchorScrolling: 'enabled',
        scrollPositionRestoration: 'enabled', // Does not seem to work, default browser works
      }),
      // Causes resolveNavigationPromiseOnError to not work!!!
      // withNavigationErrorHandler((error: NavigationError) => {
      //   console.log('Navigationerr:', error);
      //   const router = inject(Router);
      //   return new RedirectCommand(router.parseUrl('/page-not-found'));
      // }),
    ),
    provideHttpClient(withInterceptorsFromDi()),
  ],
};
