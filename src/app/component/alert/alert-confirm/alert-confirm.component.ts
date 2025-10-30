import { Component, OnInit, Inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { IDataAlertConfirm, IResultAlertConfirm } from './alert-confirm.types';

@Component({
  selector: 'app-alert-confirm',
  templateUrl: './alert-confirm.component.html',
  styleUrls: ['./alert-confirm.component.scss']
})
export class AlertConfirmComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<AlertConfirmComponent>,
    @Inject(MAT_DIALOG_DATA) public data: IDataAlertConfirm
  ) { }

  reject = new FormControl('');
  date = new FormControl('');
  attribute = new FormControl(0);

  ngOnInit() {
    this.reject.setValue(this.data.reject || '');
    this.date.setValue(this.data.date || '');
    this.attribute.setValue(this.data.attribute?.id || 0);
  }

  confirm(btn:string): void {

    this.dialogRef.close({
      ok:true,
      reject: this.reject.value,
      date: this.date.value,
      attribute_id: this.attribute.value,
      btn: btn
    } as IResultAlertConfirm)
  }


}
