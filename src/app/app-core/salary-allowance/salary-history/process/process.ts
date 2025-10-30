import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { HistorySalary_Service } from "~/services/api/category/history-salary.service";
import { IHrmSalaryHistory } from "~/services/api/category/salary.interface";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-process",
  templateUrl: "./process.html",
})
export class ProcessComponent {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessComponent>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IHrmSalaryHistory>
  ) {}
  disable = true;
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = false;

  ngOnInit(): void {
    this.fmIntoConfig(this.data);
  }

  fmIntoConfig(item: Partial<IHrmSalaryHistory>) {
    console.log("item:", item);
    const config = {
      hrm_staff_id: [item.hrm_staff_id, [Validators.required]],
      salary_circle_start: [item.salary_circle_start || "", [Validators.required]],
      salary_circle_end: [item.salary_circle_end || "", [Validators.required]],
      base_salary: [item.base_salary || "", [Validators.required]],
      bonus: [item.bonus || 0,],
      deduction: [item.deduction || 0,],
      net_salary: [item.net_salary || "", [Validators.required]],
      payment_status: [item.payment_status || "1"],
      invoice_code: [item.invoice_code || "", [Validators.required]],
      payment_date: [item.payment_date || "", [Validators.required]],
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
      HistorySalary_Service.update$(
        {
          id: this.data.id,
          hrm_staff_id: value.hrm_staff_id,
          salary_circle_start: value.salary_circle_start,
          salary_circle_end: value.salary_circle_end,
          base_salary: value.base_salary,
          bonus: value.bonus,
          deduction: value.deduction,
          net_salary: value.net_salary,
          payment_status: value.payment_status,
          invoice_code: value.invoice_code,
          payment_date: value.payment_date,
          note: value.note,
        },
        this.alertActionService
      )
        .pipe(
          take(1),
          finalize(() => (this.loadingBtn = false))
        )
        .subscribe((res) => {
          this.dialogRef.close(true);
        });
    } else {
      HistorySalary_Service.insert$(
        {
          hrm_staff_id: value.hrm_staff_id,
          salary_circle_start: value.salary_circle_start,
          salary_circle_end: value.salary_circle_end,
          base_salary: value.base_salary,
          bonus: value.bonus,
          deduction: value.deduction,
          net_salary: value.net_salary,
          payment_status: value.payment_status || "0",
          invoice_code: value.invoice_code,
          payment_date: value.payment_date,
          note: value.note,
        },
        this.alertActionService
      )
        .pipe(
          take(1),
          finalize(() => (this.loadingBtn = false))
        )
        .subscribe((res) => {
          this.dialogRef.close(true);
        });
    }
  }
}
