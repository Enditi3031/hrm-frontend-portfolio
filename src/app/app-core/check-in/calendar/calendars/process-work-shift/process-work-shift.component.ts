import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import * as moment from "moment";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { globals } from "~/common-globals";
import {
  ICalendarWorkShift,
  IWorkTime,
  IWorkTimeType,
} from "~/services/api/config";
import { finalize, take } from "rxjs/operators";
import { DateUtils } from "~/utils";
import { Config_Break_Time_Service } from "~/services/api/config/config-calendar/config_break_time.service";
import { Config_WorkTime_TypeService } from "~/services/api/config/config_worktime_type.service";
import { CalendarWorkShift_Service } from "~/services/api/config/config-calendar/config_calendar_work_shift.service";
import { Config_Calendar_Service } from "~/services/api/config/config-calendar/calendar.service";
@Component({
  selector: "app-process-work-shift",
  templateUrl: "./process-work-shift.component.html",
  styleUrls:["./process-work-shift.component.scss"]
})
export class Process_WorkShiftComponent implements OnInit, OnDestroy {
  private connect: Subscription;
  fm: FormGroup;
  id = 0;
  loading = true; //Kiểm tra biến này để loading trang khi gọi dữ liệu
  loadingBtn = false; //Kiểm tra biến này trước khi lưu thay đổi giá trị false và thay dổi khi gọi funct callBackSubmit vor timeOutFunct
  dataList: Partial<ICalendarWorkShift>[] = [];
  listChoose: number[] = [];
  today = moment().add(1, "days").format("YYYYMMDD");
  date: string = "";
  constructor(
    public globals: globals,
    private fbInfo: FormBuilder,
    private alertActionService: AlertActionService,
    public dialogRef: MatDialogRef<Process_WorkShiftComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit() {
    //this.date = this.data.date ? this.data.date : null;
    this.listChoose = this.data.listChoose || [];
    this.getListWorkShift(), this.fmInfoConfig(this.data.items);
  }

  ngOnDestroy() {
    if (this.connect) {
      this.connect.unsubscribe();
    }
  }
  fomatDateToRangeDate(date:any){
     const m = moment(date, "YYYYMMDD"); 
     const start = m.startOf("month").format("YYYYMMDD")
     const end = m.endOf("month").format("YYYYMMDD")
     return {
      FromStart : start,
      ToEnd: end
     }
  }
  fmInfoConfig(item: any = "") {
    // item = item && typeof item === "object" ? item : {};
    // let start_date = this.date ? this.date : moment().startOf("month").format('YYYYMMDD')
    // start_date = start_date < this.today ? this.today : start_date
    // let end_date = this.date ? this.date : moment(start_date).endOf("month").format('YYYYMMDD')
    const config: any = {
      date_off: [
        item.date_off || moment().format("YYYYMMDD"),
        [Validators.required],
      ],
      hours_off: [item.hours_off || 0, [Validators.required]],
      note: [item.note || ""],
      colors: [item.colors || ""],
    };
    this.listChoose = item.list_work_shift_id
    console.log('choose', this.listChoose)
    this.fm = this.fbInfo.group(config);
    this.loading = false;
  }
  formatTime(time: string): string {
    if (!time) return "--:--";
    return DateUtils.formatDate({
      date: time,
      formatIn: "HHmm",
      formatOut: "HH:mm",
    });
  }
  /* =========================== GET LIST =========================== */
  getListWorkShift = () => {

    const paramDate = this.fomatDateToRangeDate(this.data.date)
    console.log("data" , this.data.items)
    console.log("range",this.fomatDateToRangeDate(this.data.date))
    const sendParams: any = {
      lastId: this.globals.lastIdDefault,
      keySearch: "",
      start_date: paramDate.FromStart,
      end_date: paramDate.ToEnd,
      status: "1",
    };
    console.log("sendParams:", sendParams);
    CalendarWorkShift_Service.get_list$(sendParams, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => (this.loading = false))
      )
      .subscribe((res) => {
        this.dataList = res.data;
      });
  };
  /* =========================== PROCESS =========================== */
  onProcess = () => {
    if (!this.fm.valid || this.loadingBtn) return;
    this.loadingBtn = true;
    const value = {
      date_off: this.fm.value.date_off,
      hours_off: +this.fm.value.hours_off,
      list_work_shift: JSON.stringify(this.listChoose),
      note: this.fm.value.note,
      colors: this.fm.value.colors,
    };
    console.log("value", value);
    console.log('choose', this.listChoose)
    if (this.data.items.id) {
      Config_Calendar_Service.update$(
        {
          id: this.data.items.id,
          date_off: value.date_off,
          hours_off: value.hours_off,
          note: value.note,
          colors: value.colors,
          list_work_shift: value.list_work_shift,
        },
        this.alertActionService
      )
        .pipe(
          take(1),
          finalize(() => (this.loadingBtn = false))
        )
        .subscribe((res) => {
          this.dialogRef.close(true);
        });
    } else {
      Config_Calendar_Service.insert$(
        {
          date_off: value.date_off,
          hours_off: value.hours_off,
          note: value.note,
          colors: value.colors,
          list_work_shift: value.list_work_shift ?? "[]",
        },
        this.alertActionService
      )
        .pipe(
          take(1),
          finalize(() => (this.loadingBtn = false))
        )
        .subscribe((res) => {
          this.dialogRef.close(true);
        });
    }
  };
  onChoose = (id: number) => {
    if (!this.listChoose.includes(+id)) {
      this.listChoose.push(+id);
    } else {
      this.listChoose = this.listChoose.filter((item) => +item != +id);
    }
  };
}
