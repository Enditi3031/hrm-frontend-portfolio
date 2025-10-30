import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IDependents } from "~/services/api/hrm";
import { Hrm_Dependent_Service } from "~/services/api/hrm/dependent.service";
import { typeTaxDeducted } from "~/utils";

@Component({
  selector: "app-hrm-dependent-process",
  templateUrl: "./process.component.html",
})
export class Hrm_DependentProcess {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<Hrm_DependentProcess>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IDependents>
  ) {}
  disable = true;
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  readonly typeTaxDeducted = typeTaxDeducted
  //   readonly typeAbsent = typeAbsent
  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }
  getValueByNameTaxDeducted(name:string){
    if(!name) return null;
    return this.typeTaxDeducted.find(item => item.name === name)?.value || null
  }

  
  fmInfoConfig(item: Partial<IDependents>) {
    console.log("item:", item);
    const config = {
      staff_id: [item.staff_id || 0, [Validators.required]],
      fullname: [item.name_depentents || "", [Validators.required]],
      relation: [item.relation_staff || ""],
      tax_deduction: [this.getValueByNameTaxDeducted(item.tax_deduction_name) || ""],
      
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
      Hrm_Dependent_Service.update$(
        {
          id: this.data.id,
          name_depentents: value.fullname,
          relation_staff: value.relation,
          staff_id: +value.staff_id,
          tax_deduction: value.tax_deduction,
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
      Hrm_Dependent_Service.insert$(
        {
          name_depentents: value.fullname,
          relation_staff: value.relation,
          staff_id: +value.staff_id,
          tax_deduction: value.tax_deduction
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
