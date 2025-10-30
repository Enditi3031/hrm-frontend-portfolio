import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import {
  IPositionAllowance,
  IPositionAllowanceInsert,
} from "~/services/api/category/position-allowance.interface";
import { PositionAllowance_Service } from "~/services/api/category/position-allowance.service";
import { Config_AllowanceService } from "~/services/api/config/config_allowance.service";
import { typeAllowance, typeDeducted } from "~/utils";

@Component({
  selector: "app-process-config-position-allowance",
  templateUrl: "./process.html",
})
export class Config_PositionAllowanceProcess {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<Config_PositionAllowanceProcess>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IPositionAllowance>
  ) {}
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  readonly dataTypeAllowance = typeAllowance;
  readonly dataTypeDeduct = typeDeducted;
  dataList: { name: string; value: number }[];

  ngOnInit(): void {
    this.loadAllowances();
    this.fmInfoConfig(this.data);
  }

  loadAllowances = () => {
    Config_AllowanceService.get_list$({
      lastId: this.globals.lastIdDefault,
      keySearch: "",
      start_date: "",
      end_date: "",
    })
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        const mapData = res.data;
        this.dataList = mapData.map((item) => ({
          name: item.name,
          value: item.id,
        }));
      });
  };

  fmInfoConfig(item: Partial<IPositionAllowanceInsert>) {
    const config = {
      id: [+item.id || 0],
      hrm_position_id: [+item.hrm_position_id || 0, [Validators.required]],
      config_allowance_id: [
        +item.config_allowance_id || 0,
        [Validators.required],
      ],
      config_allowance_ids: [item.config_allowance_ids || 0, Validators.required],
    };
    this.formGroup = this.fbInfo.group(config);

    if (item.id && item.id > 0) {
      this.formGroup.get("hrm_position_id")?.disable();
    }
  }

  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;

    const value = this.formGroup.getRawValue();
    console.log("id", this.data.id);
    console.log("value tu form:", value);

    if (this.data.id) {
      // case update
      PositionAllowance_Service.update$(
        {
          id: this.data.id,
          hrm_position_id: +value.hrm_position_id,
          config_allowance_id: +value.config_allowance_id,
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
    } else if (
      value.config_allowance_ids &&
      value.config_allowance_ids.length > 1
    ) {
      // case insert_many
      PositionAllowance_Service.insert_many$(
        {
          hrm_position_id: +value.hrm_position_id,
          config_allowance_ids: value.config_allowance_ids,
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
      // case insert single
      PositionAllowance_Service.insert$(
        {
          hrm_position_id: +value.hrm_position_id,
          config_allowance_id: +value.config_allowance_id,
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
