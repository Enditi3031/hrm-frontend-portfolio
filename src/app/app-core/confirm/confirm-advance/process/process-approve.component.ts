import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import * as moment from "moment";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IHrmSalaryAdvance } from "~/services/api/hrm/hrm.interface";
import { Hrm_Salary_Advance_Service } from "~/services/api/hrm/salary_advance.service";

@Component({
  selector: "app-process-confirm-approve-hrm-absent",
  templateUrl: "./process-approve.component.html",
})
export class ProcessComfirmApproveComponent {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessComfirmApproveComponent>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IHrmSalaryAdvance>
  ) {}
  disable = true;
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;

  ngOnInit(): void {
    console.log("data:", this.data);
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IHrmSalaryAdvance>) {
    console.log("item:", item);
    const config = {
      payment_date: [moment().format("YYYYMMDD"), Validators.required],
      note: [""],
    };
    this.formGroup = this.fbInfo.group(config);
  }

  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log("id", this.data.id);
    console.log("value tu form:", value);
    Hrm_Salary_Advance_Service.update$(
      {
        id: this.data.id,
        hrm_staff_id: this.data.hrm_staff_id,
        advance_amount: this.data.advance_amount,
        request_date: this.data.request_date,
        payment_status: "1",
        payment_date: value.payment_date,
        invoice_code: this.data.invoice_code,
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
