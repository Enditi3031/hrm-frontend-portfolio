import { Component, Inject } from "@angular/core";
import { Form, FormBuilder, FormGroup } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IHrmLeaveBalance } from "~/services/api/hrm/hrm.interface";
import { Hrm_LeaveRemainService } from "~/services/api/hrm/leave_remain.service";

@Component({
  selector: "app-process-hrm-leave-remain",
  templateUrl: "./process.html",
})
export class ProcessLeaveRemain {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessLeaveRemain>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IHrmLeaveBalance>
  ) {}
  disable = true;
  FormGroup!: FormGroup;
  loadingBtn = false;
  loading = false;

  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IHrmLeaveBalance>) {
    console.log("item:", item);
    const config = {
      staff_id: [item.hrm_staff_id || 0],
      total_days: [item.total_days || 0],
      used_days: [item.used_days || 0],
      remaining_days: [item.remaining_days || 0],
      carry_forward_days: [item.carry_forward_days || 0],
      date: [item.date || ""],
    };
    this.FormGroup = this.fbInfo.group(config);
  }

  onSubmit(): void {
    if (this.loadingBtn || !this.FormGroup.valid) return;
    this.loadingBtn = true;
    const value = this.FormGroup.getRawValue();
    console.log("id", this.data.id);
    console.log("value tu form:", value);
    if (this.data.id) {
      Hrm_LeaveRemainService.update$(
        {
          id: this.data.id,
          hrm_staff_id: value.staff_id,
          total_days: +value.total_days,
          used_days: +value.used_days,
          remaining_days: +value.remaining_days,
          carry_forward_days: +value.carry_forward_days,
          date: value.date,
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
    } else {
      Hrm_LeaveRemainService.insert$(
        {
          hrm_staff_id: value.staff_id,
          total_days: +value.total_days,
          used_days: +value.used_days,
          remaining_days: +value.remaining_days,
          carry_forward_days: +value.carry_forward_days,
          date: value.date,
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
}
