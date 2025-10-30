import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import * as moment from "moment";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IWorkHistory } from "~/services/api/hrm";
import { Work_HistoryService } from "~/services/api/hrm/work_history.service";

@Component({
    selector:"app-get-list-process",
    templateUrl:"./process.component.html"
})
export class WorkHistoryProcess{
    constructor(
            public fbInfo: FormBuilder,
            public globals: globals,
            public dialogRef: MatDialogRef<WorkHistoryProcess>,
            private alertActionService: AlertActionService,
            @Inject(MAT_DIALOG_DATA) public data: Partial<IWorkHistory>
          ) {}
          disable = true;
          formGroup!: FormGroup;
          loadingBtn = false;
          loading = true;
        //   readonly typeAbsent = typeAbsent
          ngOnInit(): void {
            this.fmInfoConfig(this.data);
          }
          
          fmInfoConfig(item: Partial<IWorkHistory>) {
            console.log("item:", item);
            const config = {
              staff_id:[item.staff_id||0, [Validators.required]],
              start_date:[item.start_date||moment().format('YYYYMMDD') ,[Validators.required]],
              end_date: [item.end_date || moment().format('YYYYMMDD'),[Validators.required]],
              note:[item.note || ""],
              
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
              Work_HistoryService.update$(
                {
                  id: this.data.id,
                  staff_id: +value.staff_id,
                  start_date: value.start_date,
                  end_date: value.end_date,
                  note: value.note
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
              Work_HistoryService.insert$(
                {
                  staff_id: +value.staff_id,
                  start_date: value.start_date,
                  end_date: value.end_date,
                  note: value.note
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