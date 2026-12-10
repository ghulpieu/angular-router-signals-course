import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import { FeatureFlagService } from '../../services/feature-flag-service';

@Component({
  selector: 'dev-toolbar',
  templateUrl: './dev-toolbar.html',
  styleUrls: ['./dev-toolbar.scss'],
})
export class DevToolbar {
  protected readonly flags = inject(FeatureFlagService);

  async toggle(flag: string): Promise<void> {
    await this.flags.toggle(flag);
  }
}
