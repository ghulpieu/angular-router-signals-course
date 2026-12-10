import { Component, effect, inject, signal } from '@angular/core';

import { MessagesService } from './messages-service';

@Component({
  selector: 'messages',
  templateUrl: './messages.html',
  styleUrls: ['./messages.scss'],
  imports: [],
})
export class Messages {
  private messagesService = inject(MessagesService);

  readonly showMessages = signal(false);
  readonly errors = this.messagesService.errors;

  constructor() {
    effect(() => {
      if (this.errors().length > 0) {
        this.showMessages.set(true);
      }
    });
  }

  onClose(): void {
    this.showMessages.set(false);
  }
}
