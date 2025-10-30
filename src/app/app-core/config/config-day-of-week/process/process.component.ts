import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import * as moment from "moment";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IDayOffWeek } from "~/services/api/config";
import { DayofWeek_Service } from "~/services/api/config/config-calendar/day-of-week.service";
import { WeekDays } from "~/utils";

@Component({
  selector: "app-process-day-off-week",
  templateUrl: "./process.component.html",
})
export class ProcessDayOffWeek {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessDayOffWeek>,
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
    const config = {
      day_week: [item.day_of_week || 7, [Validators.required]],
      hours_off: [item.hours_off || 0, [Validators.required]],
      start_date: [item.start_date || moment().format("YYYYMMDD")],
      end_date: [item.end_date || moment().format("YYYYMMDD")],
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
    if (this.data.id) {
      DayofWeek_Service.update$(
        {
          id: this.data.id,
          day_of_week: +value.day_week,
          hours_off: +value.hours_off,
          effective_date: value.start_date,
          expiration_date: value.end_date,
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
        expiration_date: value.end_date,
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
