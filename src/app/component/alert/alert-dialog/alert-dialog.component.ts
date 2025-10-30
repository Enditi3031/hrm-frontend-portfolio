import { Component, OnInit, Inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import * as moment from 'moment';

@Component({
    selector: 'component-alert-dialog',
    templateUrl: './alert-dialog.component.html',
    styleUrls: ['./alert-dialog.component.scss']
})
export class ComponentAlertDialog implements OnInit {

    constructor(
        public dialogRef: MatDialogRef<ComponentAlertDialog>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) { }

    reason = new FormControl('');
    date = new FormControl();
    ngOnInit() {
        if (this.data.labelDate) {
            this.date = new FormControl(this.data.date || moment().format('YYYYMMDD'))
        }
    }

    confirm(): void {
        if (this.data.action == 'reject' && this.data.labelDate) {
            this.dialogRef.close({ reason: this.reason.value || '', date: this.date.value || '' });
            return;
        }
        if (this.data.action == 'reject') {
            this.dialogRef.close(this.reason.value || '');
            return;
        }
        this.dialogRef.close(true);
    }

    confirmActionTwo(): void {
        this.dialogRef.close('actionTwo');
    }
}
