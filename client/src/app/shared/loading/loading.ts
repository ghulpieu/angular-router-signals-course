import { Component, inject, input } from '@angular/core';

// import { toSignal } from '@angular/core/rxjs-interop';
// import {
//   NavigationCancel,
//   NavigationEnd,
//   NavigationError,
//   NavigationStart,
//   RouteConfigLoadEnd,
//   RouteConfigLoadStart,
//   Router,
// } from '@angular/router';
// import { filter } from 'rxjs';

import { LoadingService } from './loading-service';

@Component({
  selector: 'loading',
  templateUrl: './loading.html',
  styleUrls: ['./loading.scss'],
  imports: [],
})
export class Loading {
  private loadingService = inject(LoadingService);

  readonly detectRoutingOngoing = input(false);
  readonly loading = this.loadingService.loading;
}
