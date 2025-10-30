import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { globals } from "~/common-globals";
import { IHrmSalaryAdvance } from "~/services/api/hrm";
import { Hrm_Salary_Advance_Service } from "~/services/api/hrm/salary_advance.service";
import { finalize, take } from "rxjs/operators";
import * as moment from "moment";

@Component({
  selector: "app-process-req-advance",
  templateUrl: "./process.html",
})
export class ReqAdvanceProcess {
  constructor(
    public globals: globals,
    public fbInfo: FormBuilder,
    public dialogRef: MatDialogRef<ReqAdvanceProcess>,
    private AlertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IHrmSalaryAdvance>
  ) {}
  disable = true;
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;

  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IHrmSalaryAdvance>) {
    console.log("item:", item);
    const config = {
      hrm_staff_id: [item.hrm_staff_id || this.globals.info.employee_id],
      advance_amount: [item.advance_amount, [Validators.required]],
      request_date: [+item.request_date || moment().format("YYYY-MM-DD") || "", [Validators.required]],
      payment_status: [item.payment_status || "0"],
      payment_date: [item.payment_date || ""],
      invoice_code: [item.invoice_code, [Validators.required]],
      note: [item.note || ""],
    };
    this.formGroup = this.fbInfo.group(config);
  }
  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log("value tu form:", value);
    Hrm_Salary_Advance_Service.insert$(
      {
        hrm_staff_id: value.hrm_staff_id,
        advance_amount: +value.advance_amount,
        request_date: value.request_date,
        payment_status: value.payment_status,
        payment_date: value.payment_date,
        invoice_code: value.invoice_code,
        note: value.note,
      },
      this.AlertActionService
    )
      .pipe(
        take(1),
        finalize(() => (this.loadingBtn = false))
      )
      .subscribe(() => {
        this.dialogRef.close(true);
      });
  }
}
