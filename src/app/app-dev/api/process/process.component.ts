import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ApiPermissionService } from "~/services/api/permission/api/api.service";

import { finalize, take } from "rxjs/operators";

@Component({
  selector: "app-process-component",
  templateUrl: "./process.component.html",
})
export class ProcessComponent implements OnInit, OnDestroy {
  public fm: FormGroup;

  constructor(
    public globals: globals,
    public fmBuilder: FormBuilder,
    private serviceAlert: AlertActionService,
    public dialogRef: MatDialogRef<ProcessComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  loading: boolean = true;
  subs = new Subscription();
  public id: number = 0;
  actionTypes = [
    { value: "view", name: "view" },
    { value: "insert", name: "add" },
    { value: "update", name: "update" },
    { value: "delete", name: "delete" },
    { value: "import", name: "import" },
    { value: "export", name: "export" },
  ];
  //----------------ENUM VARIABLES----------------
  readonly TIMEOUT_VALUE = 10000;
  params: any = {};

  ngOnInit() {
    this.id = this.data.id || 0;
    this.fmConfig(this.data.data);
    this.loading = false;
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  fmConfig(item: any = "") {
    item = item && typeof item === "object" ? item : {};

    this.fm = this.fmBuilder.group({
      biz: [item["biz"] || "", [Validators.required]],
      object: [item["object"] || "", [Validators.required]],
      function: [item["function"] || "", [Validators.required]],
      action_type: [item["action_type"] || "", [Validators.required]],
      check_permission: [
        item["check_permission"] == "1" ? true : false,
        [Validators.required],
      ],
    });
  }

  //--------------------------API FUNCTION--------------------------
  process() {
    if (this.id > 0) this.update();
    else this.insert();
  }
  //--------------------------API FUNCTION--------------------------
  processFlag = false;
  update(): void {
    if (this.processFlag) return;
    this.processFlag = true;
    const value = this.fm.value;
    console.log("value", value);

    ApiPermissionService.update$(
      {
        id: this.id,
        ...value,
        check_permission: value.check_permission ? "1" : "0",
      },
      this.serviceAlert
    )
      .pipe(
        take(1),
        finalize(() => {
          this.processFlag = false;
        })
      )
      .subscribe((res) => {
        this.dialogRef.close(true);
      });
  }

  insert(): void {
    if (this.processFlag) return;
    this.processFlag = true;
    const value = this.fm.value;
    ApiPermissionService.insert$(
      { ...value, check_permission: value.check_permission ? "1" : "0" },
      this.serviceAlert
    )
      .pipe(
        take(1),
        finalize(() => {
          this.processFlag = false;
        })
      )
      .subscribe((res) => {
        this.dialogRef.close(true);
      });
  }
}
