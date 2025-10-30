import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IBank } from "~/services/api/config";
import { Config_ConfigBankService } from "~/services/api/config/config_bank.service";

@Component({
    selector:"app-process-config-bank",
    templateUrl:"./process.component.html"
})
export class ConfigBankProcess{
    constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ConfigBankProcess>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IBank>
  ) { }
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;

  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IBank>) {
    const config = {
      code: [item.code || '', [Validators.required]],
      name: [item.name || '', [Validators.required]],
      short_name: [item.short_name || '', [Validators.required]],
      bin: [item.bin || ''],
      logo: [item.logo || ''],
    };
    this.formGroup = this.fbInfo.group(config);
  }

  //========================== SUBMIT ==========================
  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log("id:" , this.data.id);
    console.log("value tu form:",value);
    if (this.data.id) {
      Config_ConfigBankService.update$(
        {
          id: this.data.id,
          code: value.code,
          name: value.name,
          short_name: value.short_name,
          bin: value.bin,
          logo: value.logo,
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
      return;
    }

    Config_ConfigBankService.insert$(value, this.alertActionService)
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