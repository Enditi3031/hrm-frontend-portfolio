import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IAllowance } from "~/services/api/config";
import { Config_AllowanceService } from "~/services/api/config/config_allowance.service";
import { typeAllowance, typeDeducted } from "~/utils";

@Component({
    selector:"app-process-config-allowance",
    templateUrl:"./process.component.html"
})
export class ConfigAllowanceProcess{
    constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ConfigAllowanceProcess>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IAllowance>
  ) {}
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  readonly dataTypeAllowance = typeAllowance;
  readonly dataTypeDeduct = typeDeducted;
  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }
  getValueByNameTypeAllowance(name: string): string | null {
    if (!name) {
      return null;
    }
    for (const item of this.dataTypeAllowance) {
      if (item.name === name) {
        return item.value;
      }
    }
    return null;
  }
  getValueByNameDeducted(name:string): number | null{
    if (!name) {
      return null;
    }
    for (const item of this.dataTypeDeduct) {
      if (item.name === name) {
        return item.value;
      }
    }
    return null;
  }
  fmInfoConfig(item: Partial<IAllowance>) {
    const config = {
      code_allowance:[item.code || '',[Validators.required]],
      name_allowance: [item.name || '', [Validators.required]],
      amount_allowance: [item.amount || 0, [Validators.required]],
      type_allowance: [this.getValueByNameTypeAllowance(item.type_allowance) || ''],
      deducted: [this.getValueByNameDeducted(item.deducted_by) || ''],
      note: [item.note || ''],
    };
    this.formGroup = this.fbInfo.group(config);
  }
  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    let dataDeduct:[]= value.deducted
    console.log('id', this.data.id);
    console.log('value tu form:', value);
    console.log('value deduct',dataDeduct.length)
    if (this.data.id) {
      Config_AllowanceService.update$(
        {
          id: this.data.id,
          name: value.name_allowance,
          note: value.note,
          type_allowance: value.type_allowance,
          deducted_by: value.deducted,
          amount: +value.amount_allowance,
          code: value.code_allowance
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
      Config_AllowanceService.insert$(
        {
          name: value.name_allowance,
          note: value.note,
          type_allowance: value.type_allowance,
          deducted_by: value.deducted,
          amount: +value.amount_allowance,
          code: value.code_allowance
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