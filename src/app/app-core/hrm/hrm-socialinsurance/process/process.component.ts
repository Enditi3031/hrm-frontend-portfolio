import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IHrmSocialInsurance } from "~/services/api/hrm";
import { Hrm_Social_Insurance_Service } from "~/services/api/hrm/social_insurance.service";

@Component({
  selector: "app-process-hrm-social-insurance",
  templateUrl: "./process.component.html",
})
export class HrmSocialInsuranceProcess {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<HrmSocialInsuranceProcess>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IHrmSocialInsurance>
  ) {}
  disable = true;
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  //   readonly typeAbsent = typeAbsent
  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IHrmSocialInsurance>) {
    console.log("item:", item);
    const config = {
        staff_id:[item.staff_id || 0,[Validators.required]],
        insurance_id:[item.id_config_insurance || 0,[Validators.required]],
        start_date:[item.start_date ||'', [Validators.required]],
        end_date:[item.end_date ||'', [Validators.required]],
        amount:[item.amount || '', [Validators.required]],
        note:[item.note ||'']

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
      Hrm_Social_Insurance_Service.update$(
        {
          id: this.data.id,
          hrm_staff_id: value.staff_id,
          config_insurance_id:value.insurance_id,
          start_date: value.start_date,
          end_date: value.end_date,
          amount: value.amount.toString(),
          note: value.note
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
      Hrm_Social_Insurance_Service.insert$(
        {
          hrm_staff_id: value.staff_id,
          config_insurance_id:value.insurance_id,
          start_date: value.start_date,
          end_date: value.end_date,
          amount: value.amount.toString(),
          note: value.note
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
