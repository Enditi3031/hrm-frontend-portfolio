import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormControl,
  Validators,
} from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import * as moment from "moment";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { globals } from "~/common-globals";

import { finalize, take } from "rxjs/operators";
import { Config_Calendar_Service } from "~/services/api/config/config-calendar/calendar.service";
import { color } from "@amcharts/amcharts4/core";
import { IDayOffWeek } from "~/services/api/config";
import { WeekDays } from "~/utils";
import { DayofWeek_Service } from "~/services/api/config/config-calendar/day-of-week.service";
@Component({
  selector: "app-process",
  templateUrl: "./process.component.html",
})
export class Process_Component {
  // private connect: Subscription;
  // fm: FormGroup;
  // id = 0;
  // disabled = false
  // loading = true; //Kiểm tra biến này để loading trang khi gọi dữ liệu
  // loadingBtn = false; //Kiểm tra biến này trước khi lưu thay đổi giá trị false và thay dổi khi gọi funct callBackSubmit vor timeOutFunct
  // today = moment().format('YYYYMMDD')

  // constructor(
  //     public globals: globals,
  //     private fbInfo: FormBuilder,
  //     private alertActionService: AlertActionService,
  //     public dialogRef: MatDialogRef<Process_Component>,
  //     @Inject(MAT_DIALOG_DATA) public data: any
  // ) { }

  // ngOnInit() {
  //     this.id = +this.data.id
  //     this.disabled = this.data.disabled || false
  //     this.fmInfoConfig(this.data)
  // }

  // ngOnDestroy() {
  //     if (this.connect) {
  //         this.connect.unsubscribe();
  //     }
  // }

  // fmInfoConfig(item: any = "") {
  //     item = item && typeof item === "object" ? item : {};
  //     const config: any = {
  //         date_off: [item.date_off || moment().add(1).format('YYYYMMDD'), [Validators.required,]],
  //         hours_off:[item.hours_off],
  //         note: [item.note || ''],
  //         color:['']
  //         // list_work_shift:[''],
  //     };
  //     this.fm = this.fbInfo.group(config);
  //     this.loading = false;
  // }

  // /* =========================== PROCESS =========================== */
  // onProcess = () => {
  //     if (!this.fm.valid || this.loadingBtn) return;
  //     this.loadingBtn = true
  //     const value = {
  //         "date_off": this.fm.value.date_off,
  //         "hours_off":this.fm.value.hours_off,
  //         "note": this.fm.value.note,
  //     }
  //     // Config_Calendar_Service.update$(value, this.alertActionService)
  //     //     .pipe(take(1), finalize(() => this.loadingBtn = false))
  //     //     .subscribe((res) => {
  //     //         this.dialogRef.close(true)
  //     //     })
  // }
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<Process_Component>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IDayOffWeek>
  ) {}

  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  dataType = WeekDays;
  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IDayOffWeek>) {
    const startOfMonth = moment().startOf("month").format("YYYYMMDD");
    const endOfMonth = moment().endOf("month").format("YYYYMMDD");
    const config = {
      day_week: [item.day_of_week || 7, [Validators.required]],
      hours_off: [+item.hours_off || 0, [Validators.required]],
      start_date: [item.start_date || startOfMonth,[Validators.required]],
      endDate: [item.end_date || endOfMonth,[Validators.required]],
      note: [item.note || ""],
      colors: [item.colors || ""],
    };
    this.formGroup = this.fbInfo.group(config);
  }

  //========================== SUBMIT ==========================
  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log("id:", this.data.id);
    console.log("value tu form:", value);
    console.log("data", this.data);
    if (this.data.id) {
      DayofWeek_Service.update$(
        {
          id: this.data.id,
          day_of_week: +value.day_week,
          hours_off: +value.hours_off,
          effective_date: value.start_date,
          expiration_date: value.endDate,
          note: value.note,
          colors: value.colors,
        },
        this.alertActionService
      )
        .pipe(
          take(1),
          finalize(() => {
            this.loadingBtn = false;
          })
        )
        .subscribe(() => {
          this.dialogRef.close(true);
        });
      return;
    }

    DayofWeek_Service.insert$(
      {
        day_of_week: +value.day_week,
        hours_off: +value.hours_off,
        effective_date: value.start_date,
        expiration_date: value.endDate,
        note: value.note,
        colors: value.colors,
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {
          this.loadingBtn = false;
        })
      )
      .subscribe(() => {
        this.dialogRef.close(true);
      });
  }
}
