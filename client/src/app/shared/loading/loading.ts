// import { Component, effect, inject, input } from '@angular/core';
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
// // import { toSignal } from '@angular/core/rxjs-interop';
// // import {
// //   NavigationCancel,
// //   NavigationEnd,
// //   NavigationError,
// //   NavigationStart,
// //   RouteConfigLoadEnd,
// //   RouteConfigLoadStart,
// //   Router,
// // } from '@angular/router';
// // import { filter } from 'rxjs';
// import { LoadingService } from './loading-service';
// @Component({
//   selector: 'loading',
//   templateUrl: './loading.html',
//   styleUrls: ['./loading.scss'],
//   imports: [],
// })
// export class Loading {
//   private router = inject(Router);
//   private loadingService = inject(LoadingService);
//   private readonly navStart = toSignal(
//     this.router.events.pipe(
//       filter((e) => [NavigationStart, RouteConfigLoadStart].some((T) => e instanceof T)),
//     ),
//   );
//   private readonly navEnd = toSignal(
//     this.router.events.pipe(
//       filter((e) =>
//         [NavigationEnd, RouteConfigLoadEnd, NavigationCancel, NavigationError].some(
//           (T) => e instanceof T,
//         ),
//       ),
//     ),
//   );
//   readonly detectRoutingOngoing = input(false);
//   readonly loading = this.loadingService.loading;
//   constructor() {
//     effect(() => {
//       const start = this.navStart();
//       const detect = this.detectRoutingOngoing();
//       if (!start || !detect) return;
//       this.loadingService.loadingOn();
//     });
//     effect(() => {
//       const end = this.navEnd();
//       const detect = this.detectRoutingOngoing();
//       if (!end || !detect) return;
//       this.loadingService.loadingOff();
//     });
//   }
// }
import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';

import { LoadingService } from './loading-service';

@Component({
  selector: 'loading',
  templateUrl: 'loading.html',
  styleUrls: ['./loading.scss'],
  imports: [],
})
export class Loading {
  private readonly router = inject(Router);
  private readonly loadingService = inject(LoadingService);

  readonly detectRoutingOngoing = input(false);

  readonly loading = computed(
    () =>
      this.loadingService.loading() ||
      (this.detectRoutingOngoing() && this.router.currentNavigation() !== null),
  );
}
