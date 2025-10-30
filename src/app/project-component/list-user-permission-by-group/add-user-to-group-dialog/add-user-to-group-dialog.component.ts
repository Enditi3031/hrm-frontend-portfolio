import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { ActivatedRoute } from "@angular/router";
import { Subscription } from "rxjs";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ConfigGroupGetList } from "~/utils/constant/key/config";
import { AdminsKeyGetList } from "~/utils/constant/key/user";
import { admin_service } from "~/utils/constant/service/admin";
import { permission_service } from "~/utils/constant/service/permission";
import { Table } from "~/utils/models/table.interface";
import { IO } from "~/utils/sendRequest";

@Component({
  selector: "app-add-user-to-group-component",
  templateUrl: "./add-user-to-group-dialog.component.html",
})
export class AddUserToGroupComponent implements OnInit, OnDestroy {
  public fm: FormGroup;

  constructor(
    public router: ActivatedRoute,
    public globals: globals,
    public fmBuilder: FormBuilder,
    private serviceAlert: AlertActionService,
    public dialogRef: MatDialogRef<AddUserToGroupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  public id: number = 0;
  readonly TIMEOUT_VALUE = 10000;
  loading: boolean = true;
  subs = new Subscription();
  params: any = {};
  processFlag = false;
  group_levels = [
    { name: "memberCompany", value: "2" },
    { name: "branch", value: "3" },
    { name: "agency", value: "4" },
  ];
  keys = AdminsKeyGetList;
  selectedUsersToAdd: number[] = [];

  table: Table = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "userName",
        field: AdminsKeyGetList.user_nm,
        show: true,
        sort: true,
      },
      {
        title: "userLevel",
        field: "user_level",
        type: "status",
        show: true,
        sort: true,
      },
      {
        title: "company",
        field: AdminsKeyGetList.company_name,
        show: true,
        sort: true,
      },
      {
        title: "branch",
        field: AdminsKeyGetList.branch_name,
        show: true,
        sort: true,
      },
      {
        title: "agency",
        field: AdminsKeyGetList.agency_name,
        show: true,
        sort: true,
      },
      {
        title: "select",
        field: "action",
        type: "action",
        show: true,
        sort: true,
      },
    ],

    data: <any>[],
    total: 0,
    lastId: this.globals.lastIdDefault,
    valueSearch: "",
  };

  ngOnInit() {
    this.fmConfig();
    this.getList();
    this.loading = false;
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  fmConfig(item: any = "") {
    item = item && typeof item === "object" ? item : {};

    this.fm = this.fmBuilder.group({
      group_level: [
        item[ConfigGroupGetList.group_level] || "",
        [Validators.required],
      ],
      code: [item[ConfigGroupGetList.code] || "", [Validators.required]],
      name: [item[ConfigGroupGetList.name] || "", [Validators.required]],
    });
  }

  //--------------------------API FUNCTION--------------------------
  getList(params: any = {}): void {
    this.params = {
      last_id: params.lastId ?? this.globals.lastIdDefault,
      key_search: params.code ?? "",
      group_id: this.data?.group_id,
    };
    IO.sendRequest(
      admin_service.get_user_by_group_permission,
      Object.values(this.params),
      this.callBackGetList,
      true,
      this.timeOutFunct
    );
  }
  timeOutFunct(e: any) {
    this.loading = false;
    this.serviceAlert.errorTimeout();
  }

  callBackGetList = (requestInfo: any, result: any) => {
    this.loading = false;
    if (+result["proc_status"] == 1) {
      const data: any[] = result["proc_data"]["rows"];
      this.table.data = data;
      this.table.total = result["proc_data"]["rowTotal"];
      if (data.length)
        this.table.lastId = data[data.length - 1][AdminsKeyGetList.id];
      return;
    }
    this.serviceAlert.error(result["proc_message"]);
  };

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

  process(): void {
    if (this.processFlag) return;
    this.processFlag = true;
    this.params = {
      group_id: this.data?.group_id,
      user_ids: this.selectedUsersToAdd,
    };
    IO.sendRequest(
      permission_service.add_members_to_group,
      Object.values(this.params),
      this.callBackProcess,
      true,
      this.timeOutFunctProcess,
      this.TIMEOUT_VALUE
    );
  }

  callBackProcess = (requestInfo: any, result: any) => {
    this.processFlag = false;
    if (+result["proc_status"] === 1) {
      this.serviceAlert.updateSuccess(result["proc_message"]);
      this.dialogRef.close(true);
      return;
    }
    this.serviceAlert.error(result["proc_message"]);
    this.loading = false;
  };

  timeOutFunctProcess = (e: any) => {
    this.serviceAlert.errorTimeout();
    this.processFlag = false;
  };

  changeSelectStatus(item: any) {
    const isUserIdInSelected = this.selectedUsersToAdd.includes(
      item[AdminsKeyGetList.id]
    );
    if (isUserIdInSelected) {
      this.selectedUsersToAdd = this.selectedUsersToAdd.filter(
        (i) => i !== item[AdminsKeyGetList.id]
      );
    } else {
      this.selectedUsersToAdd.push(item[AdminsKeyGetList.id]);
    }
  }
}
