import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IAbsent } from "~/services/api/config";
import { Config_AbsentService } from "~/services/api/config/config_absent.service";
import { typeAbsent } from "~/utils";

@Component({
  selector: "app-process-config-absent",
  templateUrl: "./process.component.html",
})
export class ConfigAbsentProcess_Component {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ConfigAbsentProcess_Component>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IAbsent>
  ) {}
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  readonly typeAbsent = typeAbsent
  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }
  
  fmInfoConfig(item: Partial<IAbsent>) {
    const config = {
      absent_name: [item.name || "", [Validators.required]],
      type_absent: [item.type_absent || "0"],
      note: [item.note || ""],
      absent_code:[item.codeAbsent || "", [Validators.required]]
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
      Config_AbsentService.update$(
        {
          id: this.data.id,
          name: value.absent_name,
          note: value.note,
          type_absent: value.type_absent,
          codeAbsent: value.absent_code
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
      Config_AbsentService.insert$(
        {
          name: value.absent_name,
          note: value.note,
          type_absent: value.type_absent,
          codeAbsent: value.absent_code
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
