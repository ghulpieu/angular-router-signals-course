import { Component, effect, inject, linkedSignal, signal } from '@angular/core';

import { MessagesService } from './messages-service';

@Component({
  selector: 'messages',
  templateUrl: './messages.html',
  styleUrls: ['./messages.scss'],
})
export class Messages {
  private messagesService = inject(MessagesService);

  readonly errors = this.messagesService.errors;
  // readonly showMessages = signal(false);

  // constructor() {
  //   effect(() => {
  //     if (this.errors().length > 0) {
  //       this.showMessages.set(true);
  //     }
  //   });
  // }

  // Automatically becomes 'true' whenever `errors()` updates with items,
  // while still allowing manual overrides via `.set(false)`
  readonly showMessages = linkedSignal(() => this.errors().length > 0);

  onClose(): void {
    this.showMessages.set(false);

    // Optional: Uncomment if you want dismissing to wipe the service state too
    // this.messagesService.clear()
  }
}
