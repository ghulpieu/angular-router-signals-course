import { computed, Service, signal } from '@angular/core';

@Service()
export class MessagesService {
  private readonly _errors = signal<string[]>([]);

  readonly errors = computed(() => this._errors().filter((e) => e.trim().length > 0));

  showErrors(...errors: string[]): void {
    this._errors.set(errors);
  }

  clear(): void {
    this._errors.set([]);
  }
}
