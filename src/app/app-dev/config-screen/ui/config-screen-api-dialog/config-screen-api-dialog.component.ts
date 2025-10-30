import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { ActivatedRoute, Router } from "@angular/router";
import { Subscription } from "rxjs";
import { finalize, take, debounceTime } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IGetListApiScreen } from "~/services/api/permission/api-screen/api-screen.key.interface";
import {
  IParamChangePermissionScreenApi,
  IParamGetListScreenApi,
} from "~/services/api/permission/api-screen/api-screen.params.interface";
import { ScreenApiPermissionService } from "~/services/api/permission/api-screen/api-screen.service";
import { IGetListApi } from "~/services/api/permission/api/api.key.interface";
import {
  IParamGetListApi,
  IParamGetListNotOnScreenApi,
} from "~/services/api/permission/api/api.params.interface";
import { ApiPermissionService } from "~/services/api/permission/api/api.service";
import { Table } from "~/utils/models/table.interface";
import { IO } from "~/utils/sendRequest";

interface ListParams {
  lastId?: number;
  code?: string;
}

@Component({
  selector: "app-config-screen-api-dialog-component",
  templateUrl: "./config-screen-api-dialog.component.html",
})
export class ConfigScreenAPIDialogComponent implements OnInit, OnDestroy {
  public fm: FormGroup;
  public fmSelectedAPI: FormGroup;

  constructor(
    private dialog: MatDialog,
    public router: ActivatedRoute,
    public navigate: Router,
    public globals: globals,
    public fmBuilder: FormBuilder,
    private serviceAlert: AlertActionService,
    public dialogRef: MatDialogRef<ConfigScreenAPIDialogComponent>,
    public snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  loading: boolean = true;
  subs = new Subscription();
  public id: number = 0;
  actionTypes = [
    { value: "", name: "all" },
    { value: "view", name: "view" },
    { value: "insert", name: "insert" },
    { value: "update", name: "update" },
    { value: "delete", name: "delete" },
    { value: "import", name: "import" },
    { value: "export", name: "export" },
  ];
  key_search: FormControl = new FormControl("");

  //----------------ENUM VARIABLES----------------
  readonly TIMEOUT_VALUE = 10000;

  //-----------------TABLE VARIABLES-----------------

  params: any = {};
  // region table
  unselectTable: Table<IGetListApi, IParamGetListNotOnScreenApi> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "Biz",
        field: "biz",
        show: true,
        sort: true,
      },
      {
        title: "Object",
        field: "object",
        show: true,
        sort: true,
      },
      {
        title: "Function",
        field: "function",
        show: true,
        sort: true,
      },
      {
        title: "actionType",
        field: "action_type",
        type: "status",
        show: true,
        sort: true,
      },
      { title: "action", field: "action", show: true, sort: false },
    ],

    data: <any>[],
    total: 0,
    lastId: this.globals.lastIdDefault,
    valueSearch: "",
  };

  table: Table<IGetListApiScreen, IParamGetListScreenApi> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "Biz",
        field: "biz",
        show: true,
        sort: true,
      },
      {
        title: "Object",
        field: "object",
        show: true,
        sort: true,
      },
      {
        title: "Function",
        field: "function",
        show: true,
        sort: true,
      },
      {
        title: "actionType",
        field: "action_type",
        type: "status",
        show: true,
        sort: true,
      },
      {
        title: "Check permission",
        field: "check_permission",
        type: "checkbox",
        show: true,
        sort: true,
      },
      {
        title: "action",
        field: "action",
        show: true,
        sort: false,
      },
    ],

    data: <any>[],
    total: 0,
    lastId: this.globals.lastIdDefault,
    valueSearch: "",
  };
  // region ngOnInit
  ngOnInit() {
    this.onSearchListAPISelected(); // Gọi API lấy danh sách
    this.onSearchListAPIUnSelected();
    this.fmConfig();
    this.loading = false; //Danh sách mẫu
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  // region fmConfig
  fmConfig() {
    this.fm = this.fmBuilder.group({
      biz: ["", []],
      object: ["", []],
      function: ["", []],
      action_type: ["", []],
    });
    console.log("fm", this.fm.value);
  }

  //--------------------------API FUNCTION--------------------------
  onSearchListAPISelected() {
    this.getListAPISelected({});
  }

  onSearchListAPIUnSelected() {
    this.getListAPIUnSelected({ screen_id: this.data.data.id });
  }

  // region lấy danh sách đã chọn
  getListAPISelected(sendParams: any): void {
    this.table.params = {
      last_id: sendParams.lastId || this.globals.lastIdDefault,
      key_search: this.key_search.value || "",
      screen_id: this.data.id || 0,
    };
    ScreenApiPermissionService.get_list$(this.table.params, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.table.data = res.data;
        this.table.lastId = res.lastId;
        this.table.total = res.rowTotal;
      });
  }

  // region DS API chưa chọn
  getListAPIUnSelected(sendParams: any): void {
    // get data from form
    const formSelectedValue = this.fm ? this.fm.value || {} : {};
    this.unselectTable.params = {
      last_id: sendParams.lastId || this.globals.lastIdDefault,
      key_search: this.key_search.value || "",
      biz: formSelectedValue.biz || "",
      object: formSelectedValue.object?.object || "",
      action_type: formSelectedValue.action_type || "",
      screen_id: sendParams.screen_id || 0,
    };
    ApiPermissionService.get_list_not_on_screen$(
      this.unselectTable.params,
      this.serviceAlert
    )
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.unselectTable.data = res.data;
        this.unselectTable.lastId = res.lastId;
        this.unselectTable.total = res.rowTotal;
      });
  }
  //--------------------------API FUNCTION--------------------------
  // region change_permission
  processFlag = false;
  update(item: IGetListApiScreen): void {
    if (this.processFlag) return;
    this.processFlag = true;

    const params: IParamChangePermissionScreenApi = {
      id: item.id,
      check_permission: item.check_permission,
    };

    ScreenApiPermissionService.change_permission$(params, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.processFlag = false;
        })
      )
      .subscribe((res) => {
        // this.dialogRef.close(true);
      });
  }

  // region handleChangeCheckPermissionStatus
  handleChangeCheckPermissionStatus = (item: any, index: number) => {
    this.update(item);
  };
  // region clickDelete
  clickDelete(item: any, index: number): void {
    let dialogRef = this.dialog.open(ComponentAlertDialog, {
      width: "450px",
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "land",
          name: `${item["biz"]} - ${item["object"]} - ${item["function"]}`,
        },
        icon: "question_mark",
      },
    });
    dialogRef.afterClosed().subscribe((result: any) => {
      if (result && result == true) {
        this.deleteSubmit(item["id"], index);
      }
    });
  }
  // region delete
  deleteSubmit(id: number, index: number): void {
    if (this.processFlag) return;
    this.processFlag = true;

    ScreenApiPermissionService.delete$({ id: id }, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.processFlag = false;
        })
      )
      .subscribe((res) => {
        this.onSearchListAPISelected(); // Gọi API lấy danh sách
        this.onSearchListAPIUnSelected();
      });
  }
  // region addAPIToScreen
  addAPIToScreen = (item: any) => {
    if (this.processFlag) return;
    this.processFlag = true;

    const params = {
      screen_id: this.data.id,
      api_id: item["id"],
      check_permission: "1",
    };

    ScreenApiPermissionService.insert$(params, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.processFlag = false;
        })
      )
      .subscribe((res) => {
        this.onSearchListAPISelected(); // Gọi API lấy danh sách
        this.onSearchListAPIUnSelected();
      });
  };
}
