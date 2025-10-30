import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import * as moment from "moment";
import { switchMap, take, finalize } from "rxjs/operators";
import { of } from "rxjs";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IHrmProcessAbsent, IHrmProcessLeaveBalance } from "~/services/api/hrm";
import { Hrm_AbsentService } from "~/services/api/hrm/absent.service";
import { Hrm_LeaveRemainService } from "~/services/api/hrm/leave_remain.service";
import { IParamGetList } from "~/services/api/param.interface";

@Component({
  selector: "app-absence-create",
  templateUrl: "./absence-create.component.html",
})
export class AbsenceCreateComponent implements OnInit {
  constructor(
    private fb: FormBuilder,
    public globals: globals,
    private alertActionService: AlertActionService
  ) {}

  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  staffInfo: any = {};
  remainingDays = 0;
  takenDays = 0;
  leaveBalanceId: number | null = null;
  currentMonth: string = "";

  ngOnInit(): void {
    this.renderCurrentMonth();
    this.loadStaffInfo();
    this.loadLeaveBalance();
    this.initForm();
  }

  // ====== LẤY THÔNG TIN NHÂN VIÊN ======
  private loadStaffInfo(): void {
    this.staffInfo = {
      name: this.globals.info.employee_name || this.globals.info.name || "",
      code: this.globals.info.employee_code || "",
    };
  }
  private renderCurrentMonth(): void {
    // Lấy tháng hiện tại theo định dạng số
    this.currentMonth = moment().format("MM");
  }

  // ====== LẤY SỐ NGÀY NGHỈ CÒN LẠI ======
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
            this.takenDays = balance.used_days || 0;
            this.leaveBalanceId = balance.id;
          } else {
            this.remainingDays = 0;
            this.takenDays = 0;
          }
        },
      });
  }

  // ====== KHỞI TẠO FORM ======
  private initForm(): void {
    this.formGroup = this.fb.group({
      absent_id: [0, [Validators.required]],
      day_absent: [1, [Validators.required, Validators.min(1)]],
      note: ["", Validators.required],
      staff_id: [this.globals.info.employee_id],
      dayoff_start: [moment().format("YYYY-MM-DD"), [Validators.required]],
    });
  }

  // ====== XỬ LÝ SUBMIT ======
  onSubmit(): void {
    if (this.loadingBtn || this.formGroup.invalid) return;

    const daysRequested = this.formGroup.get("day_absent")?.value || 0;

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
        finalize(() => (this.loadingBtn = false))
      )
      .subscribe({
        next: () => {
          this.alertActionService.success("Tạo đơn nghỉ phép thành công!");
          this.formGroup.reset({
            absent_id: 0,
            day_absent: 1,
            note: "",
            staff_id: this.globals.info.employee_id,
            dayoff_start: moment().format("YYYY-MM-DD"),
          });
        },
      });
  }
}
