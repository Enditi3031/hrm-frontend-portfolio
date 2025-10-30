import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import * as moment from "moment";
import {
  debounceTime,
  distinctUntilChanged,
  finalize,
  take,
} from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { Config_ContractService } from "~/services/api/config/config_contract.service";
import { IDependents, IHrmContract } from "~/services/api/hrm";
import { Hrm_Contract_Service } from "~/services/api/hrm/contract.service";
import { Hrm_Dependent_Service } from "~/services/api/hrm/dependent.service";
import { typeTaxDeducted } from "~/utils";

@Component({
  selector: "app-hrm-dependent-process",
  templateUrl: "./process.component.html",
})
export class Hrm_ContractProcess {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<Hrm_ContractProcess>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IHrmContract>
  ) {}
  disable = true;
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  readonly typeTaxDeducted = typeTaxDeducted;
  //   readonly typeAbsent = typeAbsent
  currentStaffInfo: any = null;
  ngOnInit(): void {
    if (this.data.id && this.data.staff_id && this.data.staff_name) {
      this.currentStaffInfo = {
        id: this.data.staff_id,
        name: this.data.staff_name,
      };
    }
    this.fmInfoConfig(this.data);
    const currentId = this.formGroup.controls["config_contract_id"].value;
    if (currentId) {
      this.getByIdContract(currentId);
    }

    this.formGroup.controls["config_contract_id"].valueChanges.subscribe(
      (id: number) => {
        if (id) this.getByIdContract(id);
      }
    );
  }
  getValueByNameTaxDeducted(name: string) {
    if (!name) return null;
    return (
      this.typeTaxDeducted.find((item) => item.name === name)?.value || null
    );
  }
  getByIdContract(id: number) {
    Config_ContractService.get_by_id$({ id }, this.alertActionService)
      .pipe(take(1))
      .subscribe((res) => {
        //console.log("Dữ liệu contract:", res);

        if (res.data.type_contract === "0") {
          this.formGroup.controls["time_value"].disable({ emitEvent: false });
          this.formGroup.patchValue({ time_value: "0" });
        } else {
          this.formGroup.controls["time_value"].enable({ emitEvent: false });
        }
      });
  }
  fmInfoConfig(item: Partial<IHrmContract>) {
    console.log("item:", item);
    const config = {
      staff_id: [item.staff_id || 0, [Validators.required]],
      config_contract_id: [
        item.config_contract_id || "",
        [Validators.required],
      ],
      code: [item.code_contract || "",[Validators.required]],
      time_value: [item.month_value || ""],
      start_time: [item.time_start || moment().format("YYYYMMDD")],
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
      Hrm_Contract_Service.update$(
        {
          id: this.data.id,
          code_contract: value.code,
          config_contract_id: value.config_contract_id,
          time: value.time_value,
          start_time: value.start_time,
          staff_id: value.staff_id,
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
      Hrm_Contract_Service.insert$(
        {
          code_contract: value.code,
          config_contract_id: value.config_contract_id,
          time: value.time_value,
          start_time: value.start_time,
          staff_id: value.staff_id,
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
