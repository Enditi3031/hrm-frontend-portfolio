import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IDiscipline } from "~/services/api/config";
import { Config_ConfigDisciplineService } from "~/services/api/config/config_discipline.service";

@Component({
  selector: "app-process-config-discipline",
  templateUrl: "./process.component.html",
})
export class ProcessConfigDiscipline {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessConfigDiscipline>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IDiscipline>
  ) {}
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;

  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IDiscipline>) {
    const config = {
      discipline_code:[item.discipline_code || "", [Validators.required]],
      discipline_name: [item.discipline_name || "", [Validators.required]],
      amount_discipline: [item.amount_discipline || 0, [Validators.required]],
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
      Config_ConfigDisciplineService.update$(
        {
          id: this.data.id,
          discipline_name: value.discipline_name,
          amount_discipline: +value.amount_discipline,
          note: value.note,
          discipline_code:value.discipline_code,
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
      Config_ConfigDisciplineService.insert$(
        {
          discipline_name: value.discipline_name,
          amount_discipline: +value.amount_discipline,
          note: value.note,
          discipline_code: value.discipline_code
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
