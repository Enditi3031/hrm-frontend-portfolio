import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { Subscription } from "rxjs";
import { finalize, take, debounceTime } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ComponentLoadingDialog } from "~/component/alert/loading-dialog/alert-message.component";
import { IO, keys, title } from "../permission-by-group.enum";
import { IGetListGroupScreen } from "~/services/api/permission/group-screen/group-screen.key.interface";
import {
  IParamGetListScreenGroup,
  IParamProcessScreenGroup,
} from "~/services/api/permission/group-screen/group-screen.params.interface";
import { Table } from "~/utils/models/table.interface";
import { ScreenGroupPermissionService } from "~/services/api/permission/group-screen/group-screen.service";

@Component({
  selector: "app-permission-by-groups",
  templateUrl: "./main.component.html",
  styleUrls: ["./main.component.scss"],
})
export class GetListComponent implements OnInit, OnDestroy {
  public dataList: any = [];
  public loading: boolean = true;
  public flags: boolean = true;
  readonly keys = keys;
  readonly title: any = title;
  @Input("group_permission_id") group_permission_id: number = 0;

  receiveGroupId(e: number) {
    this.group_permission_id = e;
    this.getList(e);
  }

  keyModule = "all";
  changeSelectingModule(key: string): void {
    console.log(key);
    this.keyModule = key;
    this.getList();
  }

  public table: Table<IGetListGroupScreen, IParamGetListScreenGroup> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "screen",
        field: "key_screen",
        show: true,
        sort: true,
        translate:true,
      },

      {
        title: "module",
        field: "key_module",
        show: true,
        sort: true,
        translate:true,

      },
      {
        title: "link",
        field: "router_screen",
        type: "link",
        show: true,
        sort: true,
      },
      {
        title: "view",
        field: "view",
        type: "checkbox",
        show: true,
        sort: true,
      },
      {
        title: "insert",
        field: "insert",
        type: "checkbox",
        show: true,
        sort: true,
      },
      {
        title: "update",
        field: "update",
        type: "checkbox",
        show: true,
        sort: true,
      },
      {
        title: "delete",
        field: "delete",
        type: "checkbox",
        show: true,
        sort: true,
      },
      {
        title: "import",
        field: "import",
        type: "checkbox",
        show: true,
        sort: true,
      },
      {
        title: "export",
        field: "export",
        type: "checkbox",
        show: true,
        sort: true,
      },
      {
        title: "action",
        field: "action",
        type: "action",
        show: true,
        sort: true,
      },
    ],
    lastId: this.globals.lastIdDefault,
    data: [],
    total: 0,
  };

  isChecked(value: any): boolean {
    let isChecked = false;
    if (value === "1") isChecked = true;
    else if (value === "0") isChecked = false;
    else if (!value) isChecked = false;
    else isChecked = false;
    return isChecked;
  }

  public processFlag = false;
  // region changePermission
  changePermission(item: any, field: string) {
    if (this.processFlag) return;
    this.processFlag = true;
    this.onOpenLoading();
    const newValue = item[field] === "1" ? "0" : "1";
    item[field] = newValue;

    if (field === "view") {
      if (newValue === "0") {
        item["insert"] = "0";
        item["update"] = "0";
        item["delete"] = "0";
        item["import"] = "0";
        item["export"] = "0";
      }
    } else {
      if (newValue === "1") {
        item["view"] = "1";
      }
    }
    const params: IParamProcessScreenGroup = {
      screen_id: item["id"],
      group_id: this.group_permission_id,
      view: item["view"] == "1" ? "1" : "0",
      insert: item["insert"] == "1" ? "1" : "0",
      update: item["update"] == "1" ? "1" : "0",
      delete: item["delete"] == "1" ? "1" : "0",
      import: item["import"] == "1" ? "1" : "0",
      export: item["export"] == "1" ? "1" : "0",
    };
    ScreenGroupPermissionService.process$(params, this.servicerAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.processFlag = false;
          this.onCloseLoading();
        })
      )
      .subscribe((res) => {});
  }
  // region initialization

  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    private servicerAlert: AlertActionService
  ) {}

  private subs = new Subscription();
  sendParams = {};

  ngOnInit(): void {
    this.getList();
  }

  onOpenLoading() {
    this.processFlag = true;
    this.dialog.open(ComponentLoadingDialog, {});
  }
  onCloseLoading() {
    this.dialog.closeAll();
    this.processFlag = false;
  }
  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  /* =========================== GET LIST =========================== */
  // region getList
  getList = (sendParams: any = {}) => {
    if (!this.group_permission_id && !this.processFlag) return;
    this.onOpenLoading();

    this.table.params = {
      last_id: sendParams.lastId || this.globals.lastIdDefault,
      key_search: sendParams.code || "",
      group_id: this.group_permission_id,
      module: this.keyModule || "",
    };

    ScreenGroupPermissionService.get_list$(
      this.table.params,
      this.servicerAlert
    )
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
          this.onCloseLoading();
        })
      )
      .subscribe((res) => {
        this.table.data = res.data;
        this.table.lastId = res.lastId;
        this.table.total = res.rowTotal;
      });
  };
  // region isCheckAll
  isCheckAll(item: any) {
    if (item["view"] == "0") return "0";
    else if (item["view"] == "1") {
      if (
        item["insert"] === "0" ||
        item["update"] === "0" ||
        item["delete"] === "0" ||
        item["import"] === "0" ||
        item["export"] === "0"
      ) {
        return "2";
      } else {
        return `1`;
      }
    } else return "0";
  }
  clickCheckAll(item: any) {
    const check = this.isCheckAll(item);
    const valueAction = check === "1" ? "0" : "1";
    item["view"] = item["view"] != "2" ? valueAction : "2";
    item["insert"] = item["insert"] != "2" ? valueAction : "2";
    item["update"] = item["update"] != "2" ? valueAction : "2";
    item["delete"] = item["delete"] != "2" ? valueAction : "2";
    item["import"] = item["import"] != "2" ? valueAction : "2";
    item["export"] = item["export"] != "2" ? valueAction : "2";
    const params: IParamProcessScreenGroup = {
      screen_id: item["id"],
      group_id: this.group_permission_id,
      view: item["view"] == "1" ? "1" : "0",
      insert: item["insert"] == "1" ? "1" : "0",
      update: item["update"] == "1" ? "1" : "0",
      delete: item["delete"] == "1" ? "1" : "0",
      import: item["import"] == "1" ? "1" : "0",
      export: item["export"] == "1" ? "1" : "0",
    };
    ScreenGroupPermissionService.process$(params, this.servicerAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.processFlag = false;
          this.onCloseLoading();
        })
      )
      .subscribe((res) => {});
  }

  /* =========================== UPDATE =========================== */
}
