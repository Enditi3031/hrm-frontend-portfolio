import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ISalary } from "~/services/api/config";
import { Config_ScaleSalaryService } from "~/services/api/config/config_salary.service";

@Component({
  selector: 'app-process-scale-salary',
  templateUrl: './process.component.html',
})
export class ConfigScaleSalary_Process implements OnInit {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ConfigScaleSalary_Process>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<ISalary>
  ) {}
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;

  ngOnInit() {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<ISalary>) {
    const config = {
      code:[item.code || '', [Validators.required]],
      name: [item.name || '', [Validators.required]],
      min_salary: [item.min_salary || 0, [Validators.required]],
      max_salary: [item.max_salary || 0, [Validators.required]],
      note: [item.note || ''],
    };
    this.formGroup = this.fbInfo.group(config);
  }
  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log('id', this.data.id);
    console.log('value tu form:', value);
    if (this.data.id) {
     Config_ScaleSalaryService.update$(
        {
          id: this.data.id,
          name: value.name,
          note: value.note,
          min_salary: +value.min_salary,
          max_salary: +value.max_salary,
          code: value.code,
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
      Config_ScaleSalaryService.insert$(
        {
          name: value.name,
          note: value.note,
          min_salary: +value.min_salary,
          max_salary: +value.max_salary,
          code: value.code,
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
