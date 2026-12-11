import { Component, inject } from '@angular/core';

import { ConfirmDialogService } from './confirm-dialog-service';

@Component({
  selector: 'confirm-dialog',
  templateUrl: './confirm-dialog.html',
  styleUrls: ['./confirm-dialog.scss'],
})
export class ConfirmDialog {
  protected readonly confirmDialog = inject(ConfirmDialogService);

  onOverlayClick(event: MouseEvent): void {
    // Only close if the user clicked directly on the backdrop, not inside the dialog
    if (event.target === event.currentTarget) {
      this.confirmDialog.answer(false);
    }
  }
}
