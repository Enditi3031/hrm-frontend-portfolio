import { Component, OnInit, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { take, finalize } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IHRMAllowance } from "~/services/api/category/allowance.interface";
import { Allowance_Service } from "~/services/api/category/allowance.service";
import { IAllowance } from "~/services/api/config";
import { Config_AllowanceService } from "~/services/api/config/config_allowance.service";

@Component({
  selector: "app-process-allowance",
  templateUrl: "./process.html",
})
export class ProcessHrmAllowanceComponent implements OnInit {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessHrmAllowanceComponent>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA)
    public data: Partial<IHRMAllowance>
  ) {}

  formGroup: FormGroup;
  loadingBtn = false;
  loading = true;
  dataList: IAllowance[]= []
  // Thêm thuộc tính để lưu thông tin nhân viên hiện tại
  currentStaffInfo: any = null;

  ngOnInit(): void {
    // Khởi tạo currentStaffInfo trước khi tạo form
    if (this.data.id && this.data.hrm_staff_id && this.data.staff_name) {
      this.currentStaffInfo = {
        id: this.data.hrm_staff_id,
        name: this.data.staff_name,
      };
    }

    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IHRMAllowance>) {
    const config = {
      config_allowance_id: [
        +item.config_allowance_ids || 0,
        Validators.required,
      ],
      actual_amount: [+item.actual_amount || 0, Validators.required],
      hrm_staff_id: [+item.hrm_staff_id || 0, Validators.required],
      start_time: [item.start_time || ""],
      end_time: [item.end_time || ""],
    };

    this.formGroup = this.fbInfo.group(config);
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
    console.log("Form value:", value);

    if (this.data.id !== undefined && this.data.id !== null) {
      Allowance_Service.update$(
        {
          id: this.data.id,
          config_allowance_id: value.config_allowance_id,
          actual_amount: +value.actual_amount,
          start_time: value.start_time,
          end_time: value.end_time,
          hrm_staff_id: +value.hrm_staff_id,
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

    Allowance_Service.insert$(
      {
        config_allowance_id: value.config_allowance_id,
        actual_amount: +value.actual_amount,
        start_time: value.start_time,
        end_time: value.end_time,
        hrm_staff_id: +value.hrm_staff_id,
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
