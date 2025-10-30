import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ITaxPersional } from "~/services/api/config";
import { Config_TaxPersionalService } from "~/services/api/config/config-tax/config-tax-persional.services";

@Component({
  selector: "app-process-tax-persional",
  templateUrl: "./process.component.html",
})
export class TaxPersionalProcess {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<TaxPersionalProcess>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<ITaxPersional>
  ) {}
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;

  ngOnInit() {
    
    this.fmInfoConfig(this.data);
    
  }
  
  fmInfoConfig(item: Partial<ITaxPersional>) {
    const config = {
      regulation_ref: [item.regulation_ref || "", [Validators.required]],
      tier_no: [item.tier_no || "", [Validators.required]],
      min_income: [item.min_income || 0, [Validators.required]],
      max_income: [item.max_income || 0, [Validators.required]],
      quick_deduction: [item.quick_deduction || "", [Validators.required]],
      tax_rate: [item.tax_rate || "", [Validators.required]],
      effective_date: [item.effective_date || "", [Validators.required]],
      expired_date: [item.expired_date || ""],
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
      Config_TaxPersionalService.update$(
        {
          id: this.data.id,
          regulation_ref: value.regulation_ref,
          tier_no: value.tier_no,
          min_income: +value.min_income,
          max_income: +value.max_income,
          tax_rate: +value.tax_rate,
          quick_deduction: +value.quick_deduction,
          effective_date: value.effective_date,
          expired_date: value.expired_date,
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
      Config_TaxPersionalService.insert$(
        {
          regulation_ref: value.regulation_ref,
          tier_no: value.tier_no,
          min_income: +value.min_income,
          max_income: +value.max_income,
          quick_deduction: +value.quick_deduction,
          tax_rate: +value.tax_rate,
          effective_date: value.effective_date,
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
