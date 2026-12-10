import { Component, inject } from '@angular/core';
import { isActive, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { AuthService } from './services/auth-service';
import { DevToolbar } from './shared/dev-toolbar/dev-toolbar';
// import {MessagesComponent} from './shared/messages/messages.component';
// import {LoadingComponent} from './shared/loading/loading.component';
// import {ConfirmDialogComponent} from './shared/confirm-dialog/confirm-dialog.component';
import { NgLogo } from './shared/ng-logo/ng-logo';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  imports: [
    // MessagesComponent,
    // LoadingComponent,
    // ConfirmDialogComponent,
    NgLogo,
    DevToolbar,
    RouterOutlet,
  ],
})
export class App {
  readonly auth: AuthService = inject(AuthService);

  onActivate(component: unknown): void {
    console.log('[App outlet] activated:', component);
  }

  onDeactivate(component: unknown): void {
    console.log('[App outlet] deactivated:', component);
  }

  logout(): void {
    this.auth.logout();
  }
}
