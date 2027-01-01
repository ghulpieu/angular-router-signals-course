import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { FeatureFlagService } from '../../services/feature-flag-service';

@Component({
  selector: 'dev-toolbar',
  templateUrl: './dev-toolbar.html',
  styleUrls: ['./dev-toolbar.scss'],
})
export class DevToolbar {
  private readonly router = inject(Router);
  protected readonly flags = inject(FeatureFlagService);

  async toggle(flag: string): Promise<void> {
    await this.flags.toggle(flag);
  }

  async demoError(): Promise<void> {
    try {
      const ok = await this.router.navigateByUrl('/fail');
      console.log('[boom] RESOLVED with', ok);
    } catch (err) {
      console.error('[boom] REJECTED', err);
    }
  }
}
