import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, FormControl, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import * as moment from "moment";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { globals } from "~/common-globals";

import { finalize, take } from "rxjs/operators";
import { Config_Calendar_Service } from "~/services/api/config/config-calendar/calendar.service";
import { color } from "@amcharts/amcharts4/core";
@Component({
    selector: "app-process",
    templateUrl: "./process.component.html",

})
export class ProcessComponent implements OnInit, OnDestroy {
    private connect: Subscription;
    fm: FormGroup;
    id = 0;
    disabled = false
    loading = true; //Kiểm tra biến này để loading trang khi gọi dữ liệu
    loadingBtn = false; //Kiểm tra biến này trước khi lưu thay đổi giá trị false và thay dổi khi gọi funct callBackSubmit vor timeOutFunct
    today = moment().format('YYYYMMDD')

    constructor(
        public globals: globals,
        private fbInfo: FormBuilder,
        private alertActionService: AlertActionService,
        public dialogRef: MatDialogRef<ProcessComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) { }

    ngOnInit() {
        this.id = +this.data.id
        this.disabled = this.data.disabled || false
        this.fmInfoConfig(this.data)
    }

    ngOnDestroy() {
        if (this.connect) {
            this.connect.unsubscribe();
        }
    }

    fmInfoConfig(item: any = "") {
        item = item && typeof item === "object" ? item : {};
        const config: any = {
            date_off: [item.date_off || moment().add(1).format('YYYYMMDD'), [Validators.required,]],
            hours_off:[item.hours_off],
            note: [item.note || ''],
            color:['']
            // list_work_shift:[''],
        };
        this.fm = this.fbInfo.group(config);
        this.loading = false;
    }

    /* =========================== PROCESS =========================== */
    onProcess = () => {
        if (!this.fm.valid || this.loadingBtn) return;
        this.loadingBtn = true
        const value = {
            "date_off": this.fm.value.date_off,
            "hours_off":this.fm.value.hours_off,
            "note": this.fm.value.note,
        }
        // Config_Calendar_Service.update$(value, this.alertActionService)
        //     .pipe(take(1), finalize(() => this.loadingBtn = false))
        //     .subscribe((res) => {
        //         this.dialogRef.close(true)
        //     })
    }
}