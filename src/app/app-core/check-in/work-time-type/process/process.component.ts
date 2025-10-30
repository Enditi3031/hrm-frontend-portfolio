import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IWorkTimeType } from "~/services/api/config";
import { Config_WorkTime_TypeService } from "~/services/api/config/config_worktime_type.service";

@Component({
  selector: "app-process-worktime-type",
  templateUrl: "./process.component.html",
})
export class ConfigWorkTime_Type_Process {
  constructor(
    public fbInfo: FormBuilder,
    public global: globals,
    public dialogRef: MatDialogRef<ConfigWorkTime_Type_Process>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IWorkTimeType>
  ) {}
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;

  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IWorkTimeType>) {
    const config = {
      nameWorkTimeType: [item.nameWorkTimeType || "", [Validators.required]],
      start_time: [
        (item.start_time || "000000").slice(0, 6),
        [Validators.required],
      ],
      end_time: [
        (item.end_time || "000000").slice(0, 6),
        [Validators.required],
      ],
      start_time_add: [+item.start_add || 0, [Validators.required]],
      end_time_add: [+item.end_add || 0, [Validators.required]],
      salary_coefficient: [item.salary_coefficient || 1, [Validators.required]],
      note: [item.note || ""],
    };
    this.formGroup = this.fbInfo.group(config);
  }

  //========================== SUBMIT ==========================
  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log("id", this.data.id);
    console.log("value form:", value);
    const start_time_format =
      value.start_time.length === 4
        ? value.start_time + "00"
        : value.start_time;
    const end_time_format =
      value.end_time.length === 4 ? value.end_time + "00" : value.end_time;
    console.log("start_time",start_time_format );
    console.log("end_time", end_time_format);
    console.log("start_add", +value.start_time_add);
    console.log("end_add", +value.end_time_add);
    console.log("salary_coefficient", +value.salary_coefficient);
    if (this.data.id) {
      Config_WorkTime_TypeService.update$(
        {
          id: this.data.id,
          nameWorkTimeType: value.nameWorkTimeType.trim(),
          start_time: start_time_format,
          end_time: end_time_format,
          salary_coefficient: +value.salary_coefficient,
          note: value.note,
          start_add: +value.start_time_add,
          end_add: +value.end_time_add,
          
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

    Config_WorkTime_TypeService.insert$(
      {
        nameWorkTimeType: value.nameWorkTimeType.trim(),
        start_time: start_time_format,
        end_time: end_time_format,
        salary_coefficient: +value.salary_coefficient,
        note: value.note,
        start_add: +value.start_time_add,
        end_add: +value.end_time_add,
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
