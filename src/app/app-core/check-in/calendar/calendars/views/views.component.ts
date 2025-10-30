import { any } from '@amcharts/amcharts4/.internal/core/utils/Array';
import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';
import { Process_Component } from '../process/process.component';

import { globals } from "~/common-globals";
import { ComponentAlertDialog } from '~/component/alert/alert-dialog/alert-dialog.component';

import { finalize, take } from 'rxjs/operators';
import { Process_WorkShiftComponent } from '../process-work-shift/process-work-shift.component';
import * as moment from 'moment';
import { Config_Calendar_Service } from '~/services/api/config/config-calendar/calendar.service';


@Component({
    selector: 'app-popup-views',
    templateUrl: './views.component.html',
    styleUrls: ["./views.component.scss"],
})
export class Views_Component implements OnInit {
    public fm: FormGroup;
    public id: any = 0;
    public loading = true; //Kiểm tra biến này để loading trang khi gọi dữ liệu
    public flags = true;
    public dataList: any[] = []
    items: any = {}
    today = moment().format('YYYYMMDD')
    constructor(
        private alertActionService: AlertActionService,
        public dialogRef: MatDialogRef<Process_Component>,
        public dialog: MatDialog,
        public globals: globals,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) { }
    ngOnInit(): void {
        this.dataList = this.data.item
        this.items = this.data.item[0]//.find((item) => item.type == '0')
        this.flags = this.data.item.some((item) => item.type == '0') ? true : false
    }
    /* =========================== DELETE =========================== */
    onDelete() {
        const dialogRef = this.dialog.open(ComponentAlertDialog, {
            width: "450px",
            data: {
                message: 'alertDelete',
                action: 'delete',
                params: {},
                icon: 'question_mark'
            }
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe(result => {

            if (result && result == true) {
                // Config_Calendar_Service.delete$({ id:3 }, this.alertActionService)
                //     .pipe(take(1), finalize(() => this.loading = false))
                //     .subscribe((res) => {
                //         this.dialogRef.close(true)
                //     })
            }
        });
    }

    onProcessWorkShift(date: string) {
        let listChoose = this.data.item.filter((item) => item.type == '1')
        listChoose = listChoose.map(item => item.list_work_id)
        const dialogRef = this.dialog.open(Process_WorkShiftComponent, {
            width: "400px",
            disableClose: true,
            data: { date: date, listChoose: listChoose },
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
            if (result == true) {
                this.dialogRef.close(true)
            }
        });
    }
}