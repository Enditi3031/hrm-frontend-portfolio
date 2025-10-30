import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IHrmSalary } from "~/services/api/hrm";
import { Hrm_Salary_Service } from "~/services/api/hrm/salary.service";

@Component({
  selector: "app-process-hrm-salary",
  templateUrl: "./process.component.html",
})
export class HrmSalaryProcess {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<HrmSalaryProcess>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IHrmSalary>
  ) {}
  disable = true;
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  //   readonly typeAbsent = typeAbsent
  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IHrmSalary>) {
    console.log("item:", item);
    const config = {
      name: [item.name || ""],
      id_config_salary: [item.id_config_salary || 0, [Validators.required]],
      staff_id: [item.staff_id || 0, [Validators.required]],
      actual_salary: [item.actual_salary || "", [Validators.required]],
      time_start: [item.time_start],
      time_end: [item.time_end],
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
    if (this.data.id) {
      Hrm_Salary_Service.update$(
        {
          id: this.data.id,
          name: value.name,
          note: value.note,
          config_scale_salary_id: value.id_config_salary,
          hrm_staff_id: value.staff_id,
          actual_salary: value.actual_salary,
          start_time: value.time_start,
          end_time: value.time_end
       
          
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
      Hrm_Salary_Service.insert$(
        {
          name: value.name,
          note: value.note,
          config_scale_salary_id: value.id_config_salary,
          hrm_staff_id: value.staff_id,
          actual_salary: value.actual_salary,
          start_time: value.time_start,
          end_time: value.time_end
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
