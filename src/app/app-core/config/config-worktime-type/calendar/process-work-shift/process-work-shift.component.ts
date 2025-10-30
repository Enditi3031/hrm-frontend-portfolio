import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import * as moment from "moment";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { globals } from "~/common-globals";
import { ICalendarWorkShift, IWorkTime, IWorkTimeType } from "~/services/api/config";
import { finalize, take } from "rxjs/operators";
import { DateUtils } from "~/utils";
import { Config_Break_Time_Service } from "~/services/api/config/config-calendar/config_break_time.service";
import { Config_WorkTime_TypeService } from "~/services/api/config/config_worktime_type.service";
@Component({
    selector: "app-process-work-shift",
    templateUrl: "./process-work-shift.component.html",

})
export class ProcessWorkShiftComponent implements OnInit, OnDestroy {

    private connect: Subscription;
    fm: FormGroup;
    id = 0;
    loading = true; //Kiểm tra biến này để loading trang khi gọi dữ liệu
    loadingBtn = false; //Kiểm tra biến này trước khi lưu thay đổi giá trị false và thay dổi khi gọi funct callBackSubmit vor timeOutFunct
    dataList: Partial<IWorkTimeType>[] = []
    listChoose: number[] = []
    today = moment().add(1, 'days').format('YYYYMMDD')
    date: string = ''
    constructor(
        public globals: globals,
        private fbInfo: FormBuilder,
        private alertActionService: AlertActionService,
        public dialogRef: MatDialogRef<ProcessWorkShiftComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) { }

    ngOnInit() {
        this.date = this.data.date ? this.data.date : null
        this.listChoose = this.data.listChoose || []
        this.getListWorkShift(), this.fmInfoConfig()
    }

    ngOnDestroy() {
        if (this.connect) {
            this.connect.unsubscribe();
        }
    }

    fmInfoConfig(item: any = "") {
        item = item && typeof item === "object" ? item : {};
        let start_date = this.date ? this.date : moment().startOf("month").format('YYYYMMDD')
        start_date = start_date < this.today ? this.today : start_date
        let end_date = this.date ? this.date : moment(start_date).endOf("month").format('YYYYMMDD')
        const config: any = {
            start_date: [item.start_time || start_date, [Validators.required]],
            end_date: [item.end_time || end_date, [Validators.required]],
            note: [item.note || ''],
        };
        this.fm = this.fbInfo.group(config);
        this.loading = false;
    }
    formatTime(time: string): string {
        if (!time) return '--:--';
        return DateUtils.formatDate({ date: time, formatIn: 'HHmm', formatOut: 'HH:mm' })
    }
    /* =========================== GET LIST =========================== */
    getListWorkShift = () => {
        Config_WorkTime_TypeService.get_list$({
            lastId: this.globals.lastIdDefault,
            keySearch:"",
        }, this.alertActionService).pipe(take(1), finalize(() => {
            this.loading = false
        })).subscribe((res) => {
            this.dataList = res.data;
        });
    }
    /* =========================== PROCESS =========================== */
    onProcess = () => {
        if (!this.fm.valid || this.loadingBtn) return;
        this.loadingBtn = true
        const value = {
            "start_date": this.fm.value.start_date,
            "end_date": this.fm.value.end_date,
            "list_work_shift": Object.values(this.listChoose),
            "note": this.fm.value.note,
        }
        console.log('value', value) 
        // Config_Calendar_Service.setting_work_shift$(value, this.alertActionService)
        //     .pipe(take(1), finalize(() => this.loadingBtn = false))
        //     .subscribe((res) => {
        //         this.dialogRef.close(true)
        //     })
    }
    onChoose = (id: number) => {
        if (!this.listChoose.includes(+id)) {
            this.listChoose.push(+id);
        } else {
            this.listChoose = this.listChoose.filter(item => +item != +id);
        }
    }
}