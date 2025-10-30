import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ICalendarWorkShift } from "~/services/api/config";
import { CalendarWorkShift_Service } from "~/services/api/config/config-calendar/config_calendar_work_shift.service";

@Component({
  selector: "app-process-get-list-me",
  templateUrl: "./process.component.html",
})
export class ProcessHrmWorkShift {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessHrmWorkShift>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<ICalendarWorkShift>
  ) {}
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  dataList = [
    { value: "0", name: "Chờ duyệt" },
    { value: "1", name: "Đã duyệt" },
    { value: "2", name: "Đã từ chối" },
  ];
  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<any>) {
    const config = {
      date_work: [item.date_off || "", [Validators.required]],
      work_time_type_id: [0],
      name_worktime_type: [item.name_worktime_type || 0],
      note: [item.note || ""],
    };
    this.formGroup = this.fbInfo.group(config);
  }
  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log("id", this.data.id);
    console.log("value tu form:", value);

    CalendarWorkShift_Service.insert$(
      {
        date_work: value.date_work,
        calendar_worktime_type_id: value.work_time_type_id,
        note: value.note,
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
