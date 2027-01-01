import { Component, inject } from '@angular/core';
import {
  isActive,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterLinkWithHref,
  RouterOutlet,
} from '@angular/router';

import { AuthService } from './services/auth-service';
import { ConfirmDialog } from './shared/confirm-dialog/confirm-dialog';
import { DevToolbar } from './shared/dev-toolbar/dev-toolbar';
import { Loading } from './shared/loading/loading';
import { Messages } from './shared/messages/messages';
import { NgLogo } from './shared/ng-logo/ng-logo';

@Component({
  selector: 'root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  imports: [
    Messages,
    Loading,
    ConfirmDialog,
    NgLogo,
    DevToolbar,
    RouterOutlet,
    RouterLinkWithHref,
    RouterLinkActive,
  ],
})
export class App {
  protected readonly editingCourse = isActive('/courses/edit-course', inject(Router));

  readonly auth: AuthService = inject(AuthService);

  onActivate(component: unknown): void {
    console.log('[App outlet] activated:', component);
  }

  onDeactivate(component: unknown): void {
    console.log('[App outlet] deactivated:', component);
  }

  logout(): void {
    void this.auth.logout();
  }
}
