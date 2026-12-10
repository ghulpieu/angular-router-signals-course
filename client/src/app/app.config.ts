import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { ApplicationConfig, /* inject, */ provideZonelessChangeDetection } from '@angular/core';
import '@angular/router';

import { routes } from './app.routes';
import { CustomPreloadingStrategy } from './services/custom-preloading-strategy';

export const appConfig: ApplicationConfig = {
  providers: [provideZonelessChangeDetection(), provideHttpClient(withInterceptorsFromDi())],
};
