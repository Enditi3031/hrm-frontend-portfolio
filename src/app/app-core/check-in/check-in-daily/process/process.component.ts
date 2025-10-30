import { Component, OnInit, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { take, finalize, catchError } from "rxjs/operators";
import { of } from "rxjs";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IWorktimeStaff } from "~/services/api/checkin/worktime-staff.interface";
import { Checkin_Service } from "~/services/api/checkin/worktime-staff.service";
import * as moment from "moment";
import { TranslateService } from "@ngx-translate/core";

@Component({
  selector: "app-process-checkin",
  templateUrl: "./process.component.html",
})
export class ProcessComponent implements OnInit {
  constructor(
    private fbInfo: FormBuilder,
    public dialogRef: MatDialogRef<ProcessComponent>,
    private translate: TranslateService,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA)
    public data: Partial<IWorktimeStaff>
  ) {}

  formGroup: FormGroup;
  loadingBtn = false;
  currentCheckInTime: string = "";
  currentCheckOutTime: string = "";
  displayDate: string = "";

  ngOnInit(): void {
    let effectiveDate = this.data.effective_date;
    if (effectiveDate && /^\d{8}$/.test(effectiveDate)) {
      effectiveDate = moment(effectiveDate, "YYYYMMDD").format("YYYY-MM-DD");
    }
    this.displayDate = effectiveDate || moment().format("YYYY-MM-DD");

    this.currentCheckInTime = this.extractTimeFromDatetime(
      this.data.check_in_time
    );
    this.currentCheckOutTime = this.extractTimeFromDatetime(
      this.data.check_out_time
    );

    this.fmInfoConfig(this.data);
  }

  getSelectedDate(): string {
    const date = this.displayDate || moment().format("YYYY-MM-DD");
    return moment(date, ["YYYY-MM-DD", "YYYYMMDD"]).format("DD/MM/YYYY");
  }

  fmInfoConfig(item: Partial<IWorktimeStaff>) {
    let effectiveDate = item.effective_date;
    if (effectiveDate && /^\d{8}$/.test(effectiveDate)) {
      effectiveDate = moment(effectiveDate, "YYYYMMDD").format("DD/MM/YYYY");
    }
    effectiveDate = effectiveDate || this.displayDate;
    const normalizeTime = (time: string | null | undefined): string => {
      if (time === "0" || !time || time.trim() === "") return "";
      return time;
    };

    const config = {
      id: [item.id ? +item.id : null],
      time_start: [normalizeTime(item.time_start), Validators.required],
      time_end: [normalizeTime(item.time_end), Validators.required],
      time_start_mod: [normalizeTime(item.time_start_mod)],
      time_end_mod: [normalizeTime(item.time_end_mod)],
      note: [item.note || ""],
      hrm_staff_id: [+item.hrm_staff_id || 0, Validators.required],
      tb_calendar_work_shift_id: [
        +item.tb_calendar_work_shift_id || 0,
        Validators.required,
      ],
      reason_start_mod: [item.reason_start_mod || "", Validators.required],
      reason_end_mod: [""],
      staff_name: [item.staff_name || ""],
      staff_code: [item.staff_code || ""],
      effective_date: [effectiveDate, Validators.required],
    };

    this.formGroup = this.fbInfo.group(config);

    if (this.data.id) {
      this.formGroup.controls["time_start"].disable();
      this.formGroup.controls["time_end"].disable();
      this.formGroup.controls["hrm_staff_id"].disable();
      this.formGroup.controls["tb_calendar_work_shift_id"].disable();
      this.formGroup.controls["staff_name"].disable();
      this.formGroup.controls["staff_code"].disable();
    } else {
      this.formGroup.controls["time_start_mod"].disable();
      this.formGroup.controls["time_end_mod"].disable();
      this.formGroup.controls["reason_start_mod"].disable();
      this.formGroup.controls["reason_end_mod"].disable();
    }
  }

  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) {
      this.alertActionService.error(
        "Vui lòng điền đầy đủ các trường bắt buộc."
      );
      return;
    }

    const value = this.formGroup.getRawValue();

    if (value.hrm_staff_id <= 0) {
      this.alertActionService.error("Mã nhân viên không hợp lệ.");
      this.loadingBtn = false;
      return;
    }

    this.loadingBtn = true;

    const effectiveDate = moment(value.effective_date, [
      "DD/MM/YYYY",
      "YYYYMMDD",
    ]).format("YYYYMMDD");
    if (!this.validateEffectiveDate(effectiveDate)) {
      this.alertActionService.error("Ngày hiệu lực không hợp lệ.");
      this.loadingBtn = false;
      return;
    }

    if (this.data.id) {
      this.updateWorktime(value, effectiveDate);
    } else {
      this.insertWorktime(value, effectiveDate);
    }
  }

  private updateWorktime(value: any, effectiveDate: string): void {
    const updateData: any = {
      id: +value.id || null,
      hrm_staff_id: +value.hrm_staff_id,
      time_start: this.convertTimeToAPIFormat(value.time_start, effectiveDate),
      time_end: this.convertTimeToAPIFormat(value.time_end, effectiveDate),

      tb_calendar_work_shift_id: +value.tb_calendar_work_shift_id || 0,
    };

    const time_start_mod = this.convertTimeToAPIFormat(
      value.time_start_mod,
      effectiveDate
    );
    if (this.isValidField(time_start_mod)) {
      updateData.time_start_mod = time_start_mod;
    }

    const time_end_mod = this.convertTimeToAPIFormat(
      value.time_end_mod,
      effectiveDate
    );
    if (this.isValidField(time_end_mod)) {
      updateData.time_end_mod = time_end_mod;
    }

    if (this.isValidField(value.note)) {
      updateData.note = value.note;
    }

    if (this.isValidField(value.reason_start_mod)) {
      updateData.reason_start_mod = value.reason_start_mod;
    }

    if (this.isValidField(value.reason_end_mod)) {
      updateData.reason_end_mod = value.reason_end_mod;
    } else {
      updateData.reason_end_mod = "";
    }

    // console.log("Form value.time_end:", value.time_end);
    // console.log("Converted time_end:", updateData.time_end);
    // console.log("Full updateData:", updateData);

    Checkin_Service.update$(updateData, this.alertActionService)
      .pipe(
        take(1),
        catchError((error) => {
          console.error("Update error:", error);
          this.alertActionService.error(
            "Lỗi update: " + (error.message || "Kiểu dữ liệu không hợp lệ")
          );
          return of(null);
        }),
        finalize(() => {
          this.loadingBtn = false;
        })
      )
      .subscribe((res) => {
        if (res) {
          this.dialogRef.close(true);
        }
      });
  }

  private insertWorktime(value: any, effectiveDate: string): void {
    this.loadingBtn = true;

    const insertData = {
      time_start: this.convertTimeToAPIFormat(value.time_start, effectiveDate),
      time_end: this.convertTimeToAPIFormat(value.time_end, effectiveDate),
      note: value.note,
      hrm_staff_id: +value.hrm_staff_id,
      tb_calendar_work_shift_id: +value.tb_calendar_work_shift_id,
      reason_start_mod: value.reason_start_mod,
      reason_end_mod: value.reason_end_mod,
    };

    Checkin_Service.insert$(insertData, this.alertActionService)
      .pipe(
        take(1),
        catchError((error) => {
          console.error("Insert error:", error);
          const errorMessage =
            error.status === 409 || error.message?.includes("Duplicate")
              ? "Đã có chấm công cho ngày này!"
              : "Lỗi insert: " + (error.message || "Không thể thêm chấm công");
          this.alertActionService.error(errorMessage);
          return of(null);
        }),
        finalize(() => {
          this.loadingBtn = false;
        })
      )
      .subscribe((res) => {
        if (res) {
          this.dialogRef.close(true);
        }
      });
  }

  private isValidField(value: any, isNumeric: boolean = false): boolean {
    if (value === null || value === undefined || value === "") {
      return false;
    }
    if (isNumeric) {
      return +value > 0;
    }
    return String(value).trim() !== "";
  }

  private convertTimeToAPIFormat(
    timeStr: string,
    effectiveDate: string
  ): string {
    if (!timeStr || timeStr.trim() === "" || timeStr === "0") {
      return "0";
    }

    try {
      if (timeStr.length === 14 && /^\d{14}$/.test(timeStr)) return timeStr;

      effectiveDate = effectiveDate.replace(/-/g, "");

      let timeMoment = moment(timeStr, [
        "HH:mm",
        "h:mm A",
        "HH:mm:ss",
        "YYYY-MM-DD HH:mm:ss",
      ]);
      if (timeMoment.isValid()) {
        if (timeMoment.hour() === 0 && timeMoment.minute() === 0) {
          return "0";
        }
        const hours = timeMoment.hour().toString().padStart(2, "0");
        const minutes = timeMoment.minute().toString().padStart(2, "0");
        return `${effectiveDate}${hours}${minutes}00`;
      }

      let timeValue = timeStr;
      if (timeStr.includes(" ")) {
        const parts = timeStr.split(" ");
        if (parts.length > 1) timeValue = parts[1];
      }

      if (timeValue.includes(":")) {
        const timeParts = timeValue.split(":");
        if (timeParts.length >= 2) {
          const hours = parseInt(timeParts[0]).toString().padStart(2, "0");
          const minutes = timeParts[1].padStart(2, "0");

          if (hours === "00" && minutes === "00") return "0";
          return `${effectiveDate}${hours}${minutes}00`;
        }
      }

      if (timeValue.length === 4 && /^\d{4}$/.test(timeValue)) {
        if (timeValue === "0000") return "0";
        return `${effectiveDate}${timeValue}00`;
      }

      return timeStr;
    } catch (e) {
      console.error("Invalid time format:", timeStr);
      return "0";
    }
  }

  private extractTimeFromDatetime(dtStr: any): string {
    if (!dtStr || typeof dtStr !== "string" || dtStr === "-") return "-";
    if (dtStr.length !== 14) return dtStr.includes(":") ? dtStr : "-";

    const momentDt = moment(dtStr, "YYYYMMDDHHmmss");
    if (momentDt.isValid()) return momentDt.format("HH:mm");
    return "-";
  }

  private validateEffectiveDate(date: string): boolean {
    return date.length === 8 && /^\d{8}$/.test(date);
  }

  getDialogTitle(): string {
    return this.data.id
      ? this.translate.instant("updateCheckin")
      : this.translate.instant("addCheckin");
  }

  shouldShowCurrentValues(): boolean {
    return (
      this.data.id &&
      (this.currentCheckInTime !== "-" || this.currentCheckOutTime !== "-")
    );
  }
}
