import { Component, OnInit, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { take, finalize } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IWorktimeStaff } from "~/services/api/checkin/worktime-staff.interface";
import { Checkin_Service } from "~/services/api/checkin/worktime-staff.service";

@Component({
  selector: "app-process-checin-hik",
  templateUrl: "./process.component.html",
})
export class ProcessComponent implements OnInit {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessComponent>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IWorktimeStaff>
  ) {}

  formGroup: FormGroup;
  loadingBtn = false;
  loading = true;
  isUpdate: boolean = false;
  currentStaffInfo: any = null;

  ngOnInit(): void {
    if (this.data.id && this.data.hrm_staff_id && this.data.staff_name) {
      this.currentStaffInfo = {
        id: this.data.hrm_staff_id,
        name: this.data.staff_name,
      };
    }
    this.isUpdate = this.data.id !== undefined && this.data.id !== null;
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IWorktimeStaff>) {
    const timeStartValue = this.isUpdate
      ? item.check_in_time || ""
      : item.time_start || "";
    const timeEndValue = this.isUpdate
      ? item.check_out_time || ""
      : item.time_end || "";

    const config = {
      id: [item.id || ""],
      time_start: [timeStartValue, Validators.required],
      time_end: [timeEndValue, Validators.required],
      time_start_mod: [item.time_start_mod || ""],
      time_end_mod: [item.time_end_mod || ""],
      note: [item.note || ""],
      hrm_staff_id: [+item.hrm_staff_id || 0, Validators.required],
      tb_calendar_work_shift_id: [+item.tb_calendar_work_shift_id || 0],
      reason_start_mod: [item.reason_start_mod || ""],
      reason_end_mod: [item.reason_end_mod || ""],
    };

    this.formGroup = this.fbInfo.group(config);

    if (this.isUpdate) {
      this.formGroup.controls["time_start"].disable();
      this.formGroup.controls["time_end"].disable();
    }
  }

  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) {
      this.alertActionService.error(
        "Vui lòng điền đầy đủ các trường bắt buộc."
      );
      return;
    }
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();

    if (this.data.id !== undefined && this.data.id !== null) {
      Checkin_Service.update$(
        {
          id: value.id,
          time_start_mod: value.time_start_mod,
          time_end_mod: value.time_end_mod,
          time_start: value.time_start,
          time_end: value.time_end,
          note: value.note,
          hrm_staff_id: +value.hrm_staff_id,
          tb_calendar_work_shift_id: +value.tb_calendar_work_shift_id,
          reason_start_mod: value.reason_start_mod,
          reason_end_mod: value.reason_end_mod,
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

    Checkin_Service.insert$(
      {
        time_start: value.time_start,
        time_end: value.time_end,
        note: value.note,
        hrm_staff_id: +value.hrm_staff_id,
        tb_calendar_work_shift_id: +value.tb_calendar_work_shift_id,
        reason_start_mod: value.reason_start_mod,
        reason_end_mod: value.reason_end_mod,
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe(() => {
        this.dialogRef.close(true);
      });
  }
}
