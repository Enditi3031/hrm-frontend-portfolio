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
  selector: "app-process-config-allowance",
  templateUrl: "./process.html",
})
export class Config_AllowanceProcess {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<Config_AllowanceProcess>,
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
  getValueByNameDeducted(value: string): number[] | null {
    if (!value) {
      return null;
    }
    switch (value) {
      case "0":
        return [];
      case "1":
        return [1];
      case "2":
        return [2];
      case "3":
        return [1, 2];
      default:
        return [];
    }
  }
  formatCheckbox(): string {
   const { deducted, insurance } = this.formGroup.value;

  if (deducted && insurance) {
    return "3";
  } else if (deducted) {
    return "2";
  } else if (insurance) {
    return "1";
  }
  return "0"; // hoặc "0"
  }
  fmInfoConfig(item: Partial<IAllowance>) {
    const config = {
      code_allowance: [item.code || "", [Validators.required]],
      name_allowance: [item.name || "", [Validators.required]],
      amount_allowance: [item.amount || 0, [Validators.required]],
      type_allowance: [
       item.type_allowance || "",
      ],
      deducted: [item.deducted_by === "Thuế" ? true : item.deducted_by === "BHXH & thuế" ? true : false ],
      insurance: [item.deducted_by === "BHXH" ? true : item.deducted_by === "BHXH & thuế" ? true : false],
      //deducted_by:[this.formatCheckbox()],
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
    console.log("checkbox", this.formatCheckbox());
    if (this.data.id) {
      Config_AllowanceService.update$(
        {
          id: this.data.id,
          name: value.name_allowance,
          note: value.note,
          type_allowance: value.type_allowance,
          deducted_by:this.formatCheckbox(),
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
          deducted_by: this.formatCheckbox(),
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
