import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ICalendarWorkShift } from "~/services/api/config";
import { CalendarWorkShift_Service } from "~/services/api/config/config-calendar/config_calendar_work_shift.service";

@Component({
    selector:"app-process-over-time",
    templateUrl:"./process.component.html"
})
export class ProcessOverTimeComponent{
    constructor(
        public fbInfo: FormBuilder,
        public globals: globals,
        public dialogRef: MatDialogRef<ProcessOverTimeComponent>,
        private alertActionService: AlertActionService,
        @Inject(MAT_DIALOG_DATA) public data: Partial<ICalendarWorkShift>
      ) {}
      formGroup!: FormGroup;
      loadingBtn = false;
      loading = true;
      currentStaffInfo: any = null;
      ngOnInit(): void {
        if (this.data.id && this.data.staff_id && this.data.staff_name) {
      this.currentStaffInfo = {
        id: this.data.staff_id,
        name: this.data.staff_name,
      };
    }
        this.fmInfoConfig(this.data);
      }
    
      fmInfoConfig(item: Partial<ICalendarWorkShift>) {
        const config = {
          staff_id: [item.staff_id || 0, [Validators.required]],
        };
        this.formGroup = this.fbInfo.group(config);
      }
      onSubmit(): void {
        if (this.loadingBtn || !this.formGroup.valid) return;
        this.loadingBtn = true;
        const value = this.formGroup.getRawValue();
        console.log("value tu form:", value);
    
        if (this.data.id) {
          CalendarWorkShift_Service.change_user_access$(
            {
              id: this.data.id,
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