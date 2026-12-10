import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { firstValueFrom } from 'rxjs';

type FeatureFlags = Record<string, boolean>;

@Service()
export class FeatureFlagService {
  private readonly http = inject(HttpClient);

  private readonly flagsResource = httpResource<FeatureFlags>(() => '/api/feature-flags');

  readonly flags = this.flagsResource.value;

  isEnabled(flag: string): boolean {
    return this.flags()?.[flag] ?? false;
  }

  keys(): string[] {
    return Object.keys(this.flags() ?? {});
  }

  async toggle(flag: string): Promise<void> {
    const current = this.flags() ?? {};
    const updated = { ...current, [flag]: !current[flag] };
    await firstValueFrom(this.http.put<FeatureFlags>('/api/feature-flags', updated));
    this.flagsResource.reload();
  }
}
