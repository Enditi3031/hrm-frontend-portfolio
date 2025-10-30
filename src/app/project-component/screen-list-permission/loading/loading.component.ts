import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { globals } from '~/common-globals';

@Component({
    selector: 'app-loading-component',
    templateUrl: './loading.component.html',
    styleUrls: ['./loading.component.scss']
})
export class LoadingComponent implements OnInit {
    constructor(
        public globals: globals,
        public dialog: MatDialog,
        public dialogRef: MatDialogRef<LoadingComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) {}

    flags: boolean = true;
    public loading: boolean = true; //Kiểm tra biến này để loading trang khi gọi dữ liệu

    onClose() {
        this.dialogRef.close();
    }

    ngOnInit(): void {}
}
