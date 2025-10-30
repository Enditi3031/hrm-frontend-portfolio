import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import * as moment from "moment";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IInsurance } from "~/services/api/config";
import { Config_InsuranceService } from "~/services/api/config/config_insurance.service";

@Component({
  selector: "app-process-insurance",
  templateUrl: "./process.component.html",
})
export class ProcessInsurance {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessInsurance>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IInsurance>
  ) {}
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IInsurance>) {
    const config = {
      code_insurance: [item.code_insurance || "", [Validators.required]],
      name_insurance: [item.name_insurance || "", [Validators.required]],
      percent_employee: [item.percent_employee  || 0, [Validators.required, Validators.min(0)]  ],
      percent_company: [item.percent_company  || 0 ,[Validators.required, Validators.min(0)]],
      effective_date: [item.effective_date || moment().format("YYYYMMDD")],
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
      Config_InsuranceService.update$(
        {
          id: this.data.id,
          code_insurance: value.code_insurance,
          name_insurance: value.name_insurance,
          percent_employee: +value.percent_employee,
          percent_company: +value.percent_company,
          effective_date: value.effective_date,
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
    } else {
      Config_InsuranceService.insert$(
        {
          code_insurance: value.code_insurance,
          name_insurance: value.name_insurance,
          percent_employee: +value.percent_employee,
          percent_company: +value.percent_company,
          effective_date: value.effective_date,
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
}
