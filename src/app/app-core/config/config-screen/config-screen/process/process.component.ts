import { Component, Inject, OnInit } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { globals } from "src/app/common-globals";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { IO, keys, title, serviceList, input } from "../config-screen.enum";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { finalize, take } from "rxjs/operators";
import { Config_Screen_Service } from "~/services/api/config/config-screen/config_screen.service";
import { IParamInsertConfigScreen } from "~/services/api/config/config-screen/config_screen.interface";
@Component({
  selector: "app-class",
  templateUrl: "./process.component.html",
})
export class ProcessConfigScreenComponent implements OnInit {
  public fm: FormGroup;
  readonly title: any = title;
  readonly keys = keys;
  public id: number = 0;
  public loading: boolean = true;
  public flags: boolean = true;
  constructor(
    public formBuilder: FormBuilder,
    private serviceAlert: AlertActionService,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessConfigScreenComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit() {
    this.id = +this.data.id || 0;
    this.fmConfig(this.data);
  }

  fmConfig(item: any = "") {
    item = item && typeof item === "object" ? item : {};
    this.fm = this.formBuilder.group({
      name: [item["name"] || "", [Validators.required]],
      code: [item["code"] || "", [Validators.required]],
      note: [item["note"] || ""],
    });
    this.flags = true;
    this.loading = false;
  }

  onProcess = () => {
    if (!this.fm.valid || !this.flags) return;
    this.flags = true;
    const data = this.fm.value;
    const sendParams: IParamInsertConfigScreen = {
      code: (data.code || "").trim(),
      name: (data.name || "").trim(),
      note: (data.note || "").trim(),
    };

    if (this.id == 0) {
      Config_Screen_Service.insert$(sendParams, this.serviceAlert)
        .pipe(
          take(1),
          finalize(() => {
            this.flags = false;
          })
        )
        .subscribe((res) => {
          this.dialogRef.close(true);
        });
    } else {
      Config_Screen_Service.update$(
        { ...sendParams, id: this.id },
        this.serviceAlert
      )
        .pipe(
          take(1),
          finalize(() => {
            this.flags = false;
          })
        )
        .subscribe((res) => {
          this.dialogRef.close(true);
        });
    }
  };
}
