import { Component, OnInit, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { take, finalize } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { Hrm_DepartmentService } from "~/services/api/hrm/department.service";
import { IDepartment } from "~/services/api/hrm/hrm.interface";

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
    @Inject(MAT_DIALOG_DATA) public data: Partial<IDepartment>
  ) {}

  formGroup: FormGroup;
  loadingBtn = false;
  loading = true;

  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IDepartment>) {
    const config = {
      name: [item.name || "", Validators.required],
      code: [item.code || "", Validators.required],
      parent_id: [+item.parent_id || 0],

      last_update_username: [item.last_update_username || ""],
      update_time: [item.update_time || ""],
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

    if (this.data.id !== undefined && this.data.id !== null) {
      Hrm_DepartmentService.update$(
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

    Hrm_DepartmentService.insert$(
      {
        code: value.code,
        name: value.name,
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
  }
}
