import { Component, OnInit, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { take, finalize } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { Config_AllowanceService } from "~/services/api/config/config_allowance.service";

import { IPosition, IPositionInsert } from "~/services/api/hrm/hrm.interface";
import { Hrm_PositionService } from "~/services/api/hrm/position.service";

@Component({
  selector: "app-process-account",
  templateUrl: "./process.component.html",
})
export class ProcessComponent implements OnInit {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessComponent>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IPosition>
  ) {}

  formGroup: FormGroup;
  loadingBtn = false;
  loading = true;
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
        end_date: ""
      })
        .pipe(
          take(1),
          finalize(() => {})
        )
        .subscribe((res) => {
          const mapData =res.data
          this.dataList = mapData.map(item => ({
            name: item.name,
            value: item.id
          }))
        });
    };
  fmInfoConfig(item: Partial<IPositionInsert>) {
   
    const config = {
      name: [item.name || "", Validators.required],
      code: [item.code || "", Validators.required],
      parent_id: [+item.parent_id || 0, Validators.required],
  
      config_allowance_ids: [item.config_allowance_ids || 0],
    };

    this.formGroup = this.fbInfo.group(config);
    
  }

  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) {
      this.alertActionService.error(
        "Vui lòng điền đầy đủ các trường bắt buộc."
      );
      return;
    }
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log("value", value);
    if (this.data.id !== undefined && this.data.id !== null) {
      Hrm_PositionService.update$(
        {
          id: this.data.id,
          name: value.name,
          code: value.code,
          parent_id: +value.parent_id,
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

    Hrm_PositionService.insert$(
      {
        name: value.name,
        code: value.code,
        parent_id: +value.parent_id,
        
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
  }
}
