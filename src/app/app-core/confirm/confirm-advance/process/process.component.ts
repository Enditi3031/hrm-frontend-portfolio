import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IHrmSalaryAdvance } from "~/services/api/hrm";
import { Hrm_Salary_Advance_Service } from "~/services/api/hrm/salary_advance.service";

@Component({
  selector: "app-process-confirm-advance",
  templateUrl: "./process.component.html",
})
export class ProcessConfirmAdvanceComponent {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessConfirmAdvanceComponent>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IHrmSalaryAdvance>
  ) {}
  disable = true;
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = false;

  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IHrmSalaryAdvance>) {
    console.log("item:", item);
    const config = {
      hrm_staff_id: [item.hrm_staff_id || 1, [Validators.min(1)]],
      advance_amount: [item.advance_amount || 0, [Validators.min(0)]],
      request_date: [item.request_date || ""],
      payment_status: [item.payment_status],
      payment_date: [item.payment_date || ""],
      invoice_code: [item.invoice_code || ""],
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
    if (this.data.id) {
      Hrm_Salary_Advance_Service.update$(
        {
          id: this.data.id,
          hrm_staff_id: value.hrm_staff_id,
          advance_amount: +value.advance_amount,
          request_date: value.request_date,
          payment_status: value.payment_status,
          payment_date: value.payment_date,
          invoice_code: value.invoice_code,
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
        .subscribe((res) => {
          this.dialogRef.close(true);
        });
    } else {
      Hrm_Salary_Advance_Service.insert$(
        {
          hrm_staff_id: value.hrm_staff_id,
          advance_amount: +value.advance_amount,
          request_date: value.request_date,
          payment_status: value.payment_status || "0",
          payment_date: value.payment_date,
          invoice_code: value.invoice_code,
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
        .subscribe((res) => {
          this.dialogRef.close(true);
        });
    }
  }
}
