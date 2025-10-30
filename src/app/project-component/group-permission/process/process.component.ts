import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { ActivatedRoute } from "@angular/router";
import { Subscription } from "rxjs";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { permission_service } from "~/utils/constant/service/permission";
import { IO } from "~/utils/sendRequest";
import { ConfigGroupGetList } from "../../../../utils/constant/key/config";

@Component({
  selector: "app-process-component",
  templateUrl: "./process.component.html",
})
export class ProcessComponent implements OnInit, OnDestroy {
  public fm: FormGroup;

  constructor(
    public router: ActivatedRoute,
    public globals: globals,
    public fmBuilder: FormBuilder,
    private serviceAlert: AlertActionService,
    public dialogRef: MatDialogRef<ProcessComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  public id: number = 0;
  readonly TIMEOUT_VALUE = 10000;
  loading: boolean = true;
  subs = new Subscription();
  params: any = {};
  processFlag = false;
  group_levels = [
    { name: "memberCompany", value: "1" },
    { name: "branch_company_sub", value: "2" },
    { name: "agency", value: "3" },
    { name: "farmer", value: "4" },
  ];
  permission_level = null;
  ngOnInit() {
    console.log("this.data", this.data);

    this.id = this.data.id || 0;
    this.permission_level = this.permission_level;
    if (+this.id > 0) {
      this.getById({ id: this.id });
    } else {
      this.fmConfig();
    }
    this.loading = false;
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  fmConfig(item: any = "") {
    item = item && typeof item === "object" ? item : {};
    const require = this.permission_level == "1" ? [Validators.required] : [];
    this.fm = this.fmBuilder.group({
      group_level: [item[ConfigGroupGetList.group_level] || "", require],
      code: [item[ConfigGroupGetList.code] || "", [Validators.required]],
      name: [item[ConfigGroupGetList.name] || "", [Validators.required]],
    });
  }

  //--------------------------API FUNCTION--------------------------
  getById(params: any = {}): void {
    this.params = {
      id: params?.id,
    };
    IO.sendRequest(
      permission_service.get_by_id_group,
      Object.values(this.params),
      this.callBackGetInfo,
      true,
      this.globals.timeOutFunct,
      this.TIMEOUT_VALUE,
      "get_by_id"
    );
  }

  process() {
    if (this.id > 0) this.update();
    else this.insert();
  }

  callBackGetInfo = (requestInfo: any, result: any) => {
    if (+result["proc_status"] === 1) {
      const data: any[] = result["proc_data"]["rows"][0] || {};
      this.fmConfig(data);
      this.loading = false;
      return;
    }
    this.serviceAlert.error(result["proc_message"]);
    this.loading = false;
  };

  update(): void {
    if (this.processFlag) return;
    this.processFlag = true;
    const value = this.fm.value;

    this.params = {
      id: this.id,
      company_id: 0,
      branch_id: 0,
      agency_id: 0,
      code: value.code,
      name: value.name,
      group_level: value.group_level,
      permission_level: "1",
    };
    IO.sendRequest(
      permission_service.update_group,
      Object.values(this.params),
      this.callBackUpdate,
      true,
      this.timeOutFunctUpdate,
      this.TIMEOUT_VALUE
    );
  }

  insert(): void {
    if (this.processFlag) return;
    this.processFlag = true;
    const value = this.fm.value;
    if (this.permission_level == "1") {
      this.params = {
        company_id: 0,
        branch_id: 0,
        agency_id: 0,
        code: value.code,
        name: value.name,
        group_level: value.group_level,
        permission_level: this.permission_level,
      };
    } else {
      this.params = {
        code: value.code,
        name: value.name,
      };
    }
    const service =
      this.permission_level == "1"
        ? permission_service.insert_group
        : permission_service.insert_group_normal;
    IO.sendRequest(
      service,
      Object.values(this.params),
      this.callBackUpdate,
      true,
      this.timeOutFunctUpdate,
      this.TIMEOUT_VALUE
    );
  }

  callBackUpdate = (requestInfo: any, result: any) => {
    this.processFlag = false;
    if (+result["proc_status"] === 1) {
      this.serviceAlert.updateSuccess(result["proc_message"]);
      this.dialogRef.close(true);
      return;
    }
    this.serviceAlert.error(result["proc_message"]);
    this.loading = false;
  };

  timeOutFunctUpdate = (e: any) => {
    this.serviceAlert.errorTimeout();
    this.processFlag = false;
  };
}
