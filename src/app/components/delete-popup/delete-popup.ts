import { Component, EventEmitter, Output,  } from '@angular/core';

@Component({
  selector: 'app-delete-popup',
  imports: [],
  templateUrl: './delete-popup.html',
  styleUrl: './delete-popup.css',
})
export class DeletePopup {
@Output() confirm = new EventEmitter<void>();
@Output() cancel =  new EventEmitter<void>();
onConfirm() {
  this.confirm.emit();
}
onCancel() {
  this.cancel.emit();
}

}
