import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IContract } from "~/services/api/config";
import { Config_ContractService } from "~/services/api/config/config_contract.service";
import { typeContract } from "~/utils";

@Component({
  selector: "app-process-config-contract",
  templateUrl: "./process.component.html",
})
export class ConfigContract_Process {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ConfigContract_Process>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IContract>
  ) {}
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  dataType = typeContract;
  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }
  getValueByName(name: string): string | null {
    if (!name) {
      return null;
    }
    for (const item of this.dataType) {
      if (item.name === name) {
        return item.value;
      }
    }
    return null;
  }
  fmInfoConfig(item: Partial<IContract>) {
    const config = {
      CodeContract: [item.codeContract || "", [Validators.required]],
      name: [item.name || "", [Validators.required]],
      note: [item.note || ""],
      type_contract: [
        this.getValueByName(item.type_contract) || "0",
        [Validators.required],
      ],
      month_value: [item.month_value || 0],
    };
    this.formGroup = this.fbInfo.group(config);
    // Lắng nghe thay đổi của type_contract
    this.formGroup.get("type_contract")?.valueChanges.subscribe((value) => {
      if (value === "0") {
        this.formGroup.get("month_value")?.disable({ emitEvent: false });
        this.formGroup.get("month_value")?.setValue(0, { emitEvent: false });
      } else {
        this.formGroup.get("month_value")?.enable({ emitEvent: false });
      }
    });

    // Khởi tạo lần đầu
    if (this.formGroup.get("type_contract")?.value === "0") {
      this.formGroup.get("month_value")?.disable({ emitEvent: false });
    }
  }

  //========================== SUBMIT ==========================
  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log("id:", this.data.id);
    console.log("value tu form:", value);
    if (this.data.id) {
      Config_ContractService.update$(
        {
          id: this.data.id,
          name: value.name,
          note: value.note,
          type_contract: value.type_contract,
          month_value: value.month_value,
          codeContract: value.CodeContract,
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

    Config_ContractService.insert$(
      {
        name: value.name,
        note: value.note,
        type_contract: value.type_contract,
        month_value: value.month_value,
        codeContract: value.CodeContract,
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
