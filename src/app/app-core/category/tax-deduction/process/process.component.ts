import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ITaxDeduction, ITaxPersional } from "~/services/api/config";
import { Config_TaxDeductedService } from "~/services/api/config/config-tax/config-tax-deducted.services";
import { Config_TaxPersionalService } from "~/services/api/config/config-tax/config-tax-persional.services";
import { deDeduct } from "~/utils";

@Component({
  selector: "app-process-tax-persional",
  templateUrl: "./process.component.html",
})
export class TaxDeductionProcess {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<TaxDeductionProcess>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<ITaxDeduction>
  ) {}
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  readonly deDeducted =deDeduct
  ngOnInit() {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<ITaxDeduction>) {
    const config = {
      regulation_ref: [item.regulation_ref || "", [Validators.required]],
      deducted_type:[item.deducted_type || '0'],
      amount:[item.amount || 0],
      effective_date:[item.effective_date || ''],
      expired_date:[item.expired_date || ''],
      note:[item.note || '']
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
      Config_TaxDeductedService.update$(
        {
          id: this.data.id,
          regulation_ref: value.regulation_ref,
          deducted_type: value.deducted_type,
          amount: +value.amount,
          effective_date: value.effective_date,
          note: value.note,
          expired_date:value.expired_date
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
      Config_TaxDeductedService.insert$(
        {
          regulation_ref: value.regulation_ref,
          deducted_type: value.deducted_type,
          amount: +value.amount,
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
