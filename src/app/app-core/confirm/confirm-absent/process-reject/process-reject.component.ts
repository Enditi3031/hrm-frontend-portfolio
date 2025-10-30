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
  selector: "app-process-reject-confirm-hrm-absent",
  templateUrl: "./process-reject.component.html",
})
export class ProcessConfirmRejectLeave {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessConfirmRejectLeave>,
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
    console.log("item:", item);
    const config = {
      note_refuse: [""],
    };
    this.formGroup = this.fbInfo.group(config);
  }
  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log("id", this.data.id);
    console.log("value tu form:", value);
      Hrm_AbsentService.update$(
        {
          id: this.data.id,
          config_absent_id: this.data.id_config_absent,
          note: this.data.note,
          day_absent: +this.data.day_absent,
          hrm_staff_id: this.data.hrm_staff_id,
          status: "2",
          note_refuse: value.note_refuse, 
          datestart_off: this.data.datestart_off,
          type_absent: this.data.type_absent,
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
