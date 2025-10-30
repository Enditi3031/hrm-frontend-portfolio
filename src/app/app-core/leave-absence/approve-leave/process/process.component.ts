import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import * as moment from "moment";
import { switchMap, take, finalize } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IHrmAbsent, IHrmProcessAbsent } from "~/services/api/hrm";
import { Hrm_AbsentService } from "~/services/api/hrm/absent.service";
import { Hrm_LeaveRemainService } from "~/services/api/hrm/leave_remain.service";
import { IHrmProcessLeaveBalance } from "~/services/api/hrm";
import { IParamGetList } from "~/services/api/param.interface";
import { of } from "rxjs";

@Component({
  selector: "app-process-approve-leave",
  templateUrl: "./process.component.html",
})
export class ApproveLeaveProcess implements OnInit {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ApproveLeaveProcess>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IHrmAbsent>
  ) {}

  disable = true;
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  staffInfo: any = {};
  remainingDays: number = 0;
  leaveBalanceId: number | null = null;

  ngOnInit(): void {
    this.loadStaffInfo();
    this.loadLeaveBalance();
    this.fmInfoConfig(this.data);
  }

  private loadStaffInfo(): void {
    this.staffInfo = {
      name: this.globals.info.employee_name || this.globals.info.name || "",
      code: this.globals.info.employee_code || "",
    };
  }

  private loadLeaveBalance(): void {
    const staffId = this.globals.info.employee_id;

    if (!staffId) {
      this.loading = false;
      return;
    }

    const param: IParamGetList = {
      lastId: 9999999999999,
      keySearch: "",
      start_date: "",
      end_date: "",
    };

    Hrm_LeaveRemainService.get_list$(param, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => (this.loading = false))
      )
      .subscribe({
        next: (res) => {
          const balance = res.data?.find((b) => b.hrm_staff_id === staffId);

          if (balance) {
            this.remainingDays = balance.remaining_days || 0;
            this.leaveBalanceId = balance.id;
          } else {
            this.remainingDays = 0;
          }
        },
      });
  }

  fmInfoConfig(item: Partial<IHrmAbsent>) {
    
    const config = {
      absent_id: [item.id_config_absent || 0, [Validators.required]],
      day_absent: [
        +item.day_absent || 1,
        [Validators.required, Validators.min(1)],
      ],
      note: [item.note || "",Validators.required],
      staff_id: [this.globals.info.employee_id],
      dayoff_start: [
        item.datestart_off
          ? moment(item.datestart_off, "YYYYMMDD").format("YYYY-MM-DD")
          : moment().format("YYYY-MM-DD"),
        [Validators.required],
      ],
    };
    this.formGroup = this.fbInfo.group(config);
  }

  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;

    const daysRequested = this.formGroup.get("day_absent")?.value || 0;

    // Kiểm tra số ngày nghỉ
    if (this.remainingDays < daysRequested) {
      this.alertActionService.error(
        `Số ngày nghỉ vượt quá hạn mức! Còn lại: ${this.remainingDays} ngày, yêu cầu: ${daysRequested} ngày`
      );
      return;
    }

    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    const payloadAbsent: IHrmProcessAbsent = {
      config_absent_id: value.absent_id,
      note: value.note,
      day_absent: +value.day_absent,
      hrm_staff_id: value.staff_id,
      datestart_off: moment(value.dayoff_start).format("YYYYMMDD"),
    };

    Hrm_AbsentService.insert$(payloadAbsent, this.alertActionService)
      .pipe(
        take(1),
        switchMap((insertRes) => {
          if (!this.leaveBalanceId) {
            return of(null);
          }

          // Update leave balance
          const balanceUpdate: IHrmProcessLeaveBalance = {
            id: this.leaveBalanceId,
            hrm_staff_id: value.staff_id,
            date: moment().format("YYYYMMDD"),
            total_days: 0,
            used_days: 0,
            remaining_days: this.remainingDays - daysRequested,
            carry_forward_days: 0,
          };

          return Hrm_LeaveRemainService.update$(
            balanceUpdate,
            this.alertActionService
          );
        }),
        finalize(() => {
          this.loadingBtn = false;
        })
      )
      .subscribe({
        next: () => {
          this.dialogRef.close(true);
        },
      });
  }
}
