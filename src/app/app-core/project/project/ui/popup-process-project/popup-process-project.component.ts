import { Component, Inject, OnInit } from "@angular/core";
import { globals } from "~/common-globals";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AlertActionService } from "~/component/alert";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { F } from "~/services/api";
import { finalize, take } from "rxjs/operators";
import {
  ICustomer,
  IParamInsertCustomer,
  IStage,
  ITypeTask,
} from "~/services/api/config";
import { Config_ConfigCustomerService } from "~/services/api/config/config_customer.service";
import {
  IParamInsertProject,
  IProject,
  Project_ProjectService,
  Stage_Project,
} from "~/services/api/project";
import { IDataSearch } from "~/component/component-search/search/search.types";
import { IStaff } from "~/services/api/hrm";

@Component({
  selector: "app-popup-process-project",
  templateUrl: "./popup-process-project.component.html",
  styleUrls: ["./popup-process-project.component.scss"],
})
export class PopupProcessProjectComponent implements OnInit {
  constructor(
    public globals: globals,
    private fbInfo: FormBuilder,
    private alertActionService: AlertActionService,
    public dialogRef: MatDialogRef<PopupProcessProjectComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IProject>
  ) {}

  private subs = new Subscription();
  fm: FormGroup;
  loading = false;
  loadingBtn = false;

  detail: Partial<IProject> = {};

  ngOnInit() {
    this.fmInfoConfig(this.data);
  }
  ngOnDestroy() {
    this.subs.unsubscribe();
  }
  fmInfoConfig(item: Partial<IProject>) {
    const config: F<IParamInsertProject> = {
      code: [item.code || ""],
      name: [item.name || ""],
      note: [item.note || ""],
      stage_id: [item.stage_id || 0],
      status: [item.status || "0"],
      type: [item.type || "0"],
      customer_id: [item.customer_id || 0],
      leader_id: [item.leader_id || 0],
      id: [item.id || 0],
    };
    this.fm = this.fbInfo.group(config);
    this.detail = item;
    this.loading = false;
    this.loadingBtn = false;
  }

  onChangeCustomer(item: IDataSearch<ICustomer>): void {
    this.detail.customer_code = item.code || "";
    this.detail.customer_name = item.name || "";
  }

  onChangeLeader(item: IDataSearch<IStaff>): void {
    this.detail.leader_code = item.code || "";
    this.detail.leader_name = item.name || "";
  }

  onChangeStage(item: IDataSearch<IStage>): void {
    this.detail.stage_code = item.code || "";
    this.detail.stage_name = item.name || "";
  }

  /* =========================== PROCESS =========================== */
  onProcess = () => {
    if (!this.fm.valid || this.loadingBtn) return;
    const value = this.fm.getRawValue();
    if (!this.data.id) {
      Project_ProjectService.insert$(value, this.alertActionService)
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
    Project_ProjectService.update$(value, this.alertActionService)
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
