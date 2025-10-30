import { Component, OnInit, ViewChild } from "@angular/core";
import { FormControl } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { ActivatedRoute, Router } from "@angular/router";
import { Subscription } from "rxjs";
import { finalize, take, debounceTime } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { Table } from "~/utils/models/table.interface";
import { ProcessComponent } from "../process/process.component";
import { ApiPermissionService } from "~/services/api/permission/api/api.service";
import { IGetListApi } from "~/services/api/permission/api/api.key.interface";
import { IParamGetListApi } from "~/services/api/permission/api/api.params.interface";
interface ListParams {
  lastId?: number;
  code?: string;
}

@Component({
  selector: "config-get-list",
  templateUrl: "./get-list.component.html",
  styleUrls: ["./get-list.component.scss"],
})
export class GetListComponent implements OnInit {
  constructor(
    public globals: globals,
    private dialog: MatDialog,
    public router: Router,
    private activatedRoute: ActivatedRoute,
    private serviceAlert: AlertActionService
  ) { }

  key_search: FormControl = new FormControl("");
  action_type: FormControl = new FormControl("");
  biz: FormControl = new FormControl("");
  object: FormControl = new FormControl("");
  loading: boolean = true;
  subs = new Subscription();
  params: any = {};
  keys = {};
  actionTypes = [
    { value: "", name: "All" },
    { value: "view", name: "View" },
    { value: "insert", name: "Add" },
    { value: "update", name: "Update" },
    { value: "delete", name: "Delete" },
    { value: "import", name: "Import" },
    { value: "export", name: "Export" },
  ];

  send = { functNm: "", biz: "", object: "" }
  get = (item: IGetListApi) => {
    this.send.biz = item.biz || ''
    this.send.object = item.object || ''
    this.send.functNm = item.function || ''
  }
  //-----------------TABLE VARIABLES-----------------
  table: Table<IGetListApi, IParamGetListApi> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "Biz", field: "biz", show: true, sort: false },
      { title: "Object", field: "object", show: true, sort: false },
      { title: "Function", field: "function", show: true, sort: false },
      { title: "Check permissions", field: "check_permission", type: "custom", show: true, sort: false },
      { title: "Action type", field: "action_type", show: true, sort: false },
      { title: "action", field: "action", show: true, sort: false },
    ],

    data: <any>[],
    total: 0,
    lastId: this.globals.lastIdDefault,
    valueSearch: "",
  };
  ngOnInit() {
    this.subs.add(
      this.activatedRoute.url
        .pipe(debounceTime(500))
        .subscribe((params: any) => {
          this.onSearch(); // Gọi API lấy danh sách
          this.loading = false; //Danh sách mẫu
        })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
  //----------------DOM EVENT FUNCTION----------------
  onSearch() {
    const params: ListParams = {
      code: this.key_search.value,
      lastId: this.globals.lastIdDefault,
    };
    this.getList(params);
  }

  clickDelete(item: any, index: number): void {
    let dialogRef = this.dialog.open(ComponentAlertDialog, {
      width: "450px",
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "land",
          name: item["function"],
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

  onProcess(item: any = {}): void {
    let dialogRef = this.dialog.open(ProcessComponent, {
      width: "450px",
      data: {
        id: item["id"],
        data: item,
      },
    });
    dialogRef.afterClosed().subscribe((result: any) => {
      if (result && result == true) {
        this.onSearch();
      }
    });
  }
  //region -------------------------- getList API FUNCTION--------------------------
  getList(sendParams: any = {}): void {
    this.table.params = {
      last_id: sendParams.lastId || this.globals.lastIdDefault,
      key_search: this.key_search.value || "",
      biz: this.biz.value || "",
      object: this.object.value?.object || "",
      action_type: this.action_type.value || "",
    };
    ApiPermissionService.get_list$(this.table.params, this.serviceAlert)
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

  timeOutFunct(e: any) {
    this.loading = false;
    this.serviceAlert.errorTimeout();
  }

  deleteSubmit(id: number, index: number): void {
    ApiPermissionService.delete$({ id: id }, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.getList();
      });
  }

  callBackDeleteSubmit = (requestInfo: any, result: any) => {
    let message = result["proc_message"];
    if (+result["proc_status"] == 1) {
      this.serviceAlert.success(message);
      this.onSearch();
    } else {
      // Xử lý lỗi
      this.serviceAlert.error(message);
    }
  };
}
