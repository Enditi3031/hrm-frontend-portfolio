import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import * as moment from "moment";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IHrmAbsent } from "~/services/api/hrm";
import { Hrm_AbsentService } from "~/services/api/hrm/absent.service";

@Component({
    selector:"app-process-confirm-hrm-absent",
    templateUrl:"./process.component.html"
})
export class ProcessConfirmLeave{
     constructor(
        public fbInfo: FormBuilder,
        public globals: globals,
        public dialogRef: MatDialogRef<ProcessConfirmLeave>,
        private alertActionService: AlertActionService,
        @Inject(MAT_DIALOG_DATA) public data: Partial<IHrmAbsent>
      ) {}
      disable = true;
      formGroup!: FormGroup;
      loadingBtn = false;
      loading = true;
    //   readonly typeAbsent = typeAbsent
      ngOnInit(): void {
        this.fmInfoConfig(this.data);
      }
      
      fmInfoConfig(item: Partial<IHrmAbsent>) {
        const config = {
          absent_id:[item.id_config_absent||0, [Validators.required]],
          day_absent:[+item.day_absent||1 ,[Validators.min(1)]],
          note: [item.note || ""],
          staff_id:[item.hrm_staff_id || 0, [Validators.required]],
          status:[item.status_id || "0"],
          note_refuse:[item.note_defuse||""],
          dayoff_start:[item.datestart_off || moment().format('YYYYMMDD'),[Validators.required]]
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
          Hrm_AbsentService.update$(
            {
              id: this.data.id,
              config_absent_id: value.absent_id,
              note: value.note,
              day_absent: +value.day_absent,
              hrm_staff_id:value.staff_id,
              status:value.status,
              note_refuse:value.note_refuse,
              datestart_off:value.dayoff_start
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
          Hrm_AbsentService.insert$(
            {
              config_absent_id: value.absent_id,
              note: value.note,
              day_absent: +value.day_absent,
              hrm_staff_id:value.staff_id,
              datestart_off:value.dayoff_start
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