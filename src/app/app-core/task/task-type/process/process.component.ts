import { Component, Inject, OnInit } from "@angular/core";
import { globals } from "~/common-globals";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AlertActionService } from "~/component/alert";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { F } from "~/services/api";
import { finalize, take } from "rxjs/operators";
import { IParamInsertTypeTask, ITypeTask } from "~/services/api/config";
import { Config_TypeTaskService } from "~/services/api/config/config_type_task.service";

@Component({
  selector: 'app-process',
  templateUrl: './process.component.html',
  styleUrls: ['./process.component.scss']
})
export class ProcessComponent implements OnInit {

  constructor(
    public globals: globals,
    private fbInfo: FormBuilder,
    private alertActionService: AlertActionService,
    public dialogRef: MatDialogRef<ProcessComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Partial<ITypeTask>
  ) {}

  private subs = new Subscription();
  fm: FormGroup;
  loading = false;
  loadingBtn = false;
  ngOnInit() {
    this.fmInfoConfig(this.data);
  }
  ngOnDestroy() {
    this.subs.unsubscribe();
  }
  fmInfoConfig(item: Partial<ITypeTask>) {
    const config: F<IParamInsertTypeTask> = {
      code: [item.code || ""],
      name: [item.name || "", [Validators.required]],
      note: [item.note || ""],
    };
    this.fm = this.fbInfo.group(config);
    this.loading = false;
    this.loadingBtn = false;
  }
  /* =========================== PROCESS =========================== */
  onProcess = () => {
    if (!this.fm.valid || this.loadingBtn) return;
    const value = this.fm.getRawValue();
    if (!this.data.id) {
      Config_TypeTaskService.insert$(value, this.alertActionService)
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
    Config_TypeTaskService.update$(
      { id: this.data.id, ...value },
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
  };
}

