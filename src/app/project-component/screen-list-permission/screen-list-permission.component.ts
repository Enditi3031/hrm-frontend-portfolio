import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  Output,
  EventEmitter,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { ActivatedRoute } from "@angular/router";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IParamGetListScreen } from "~/services/api/permission/screen/screen.params.interface";
import { ScreenApiService } from "~/services/api/permission/screen/screen.service";
import { Table } from "~/utils/models/table.interface";
import { LoadingComponent } from "./loading/loading.component";
import { IGetListScreen } from "~/services/api/permission/screen/screen.key.interface";
import { ScreenListPermissionService } from "./screen-list-permission.service";
import { CompanyName, IRouter } from "~/utils";
import { environment } from "src/environments/environment";

@Component({
  selector: "app-screen-list-permission",
  templateUrl: "./screen-list-permission.component.html",
  styleUrls: ["./screen-list-permission.component.scss"],
})
export class ScreenListomponent implements OnInit, OnChanges {
  @Input("selectingGroupId") selectingGroupId: number = 0;
  @Input() permissionLevel: string = "0";
  @Output() onUpdate = new EventEmitter<Partial<IGetListScreen>>();
  @Output() onConfigApi = new EventEmitter<IGetListScreen>();
  @Output() onDelete = new EventEmitter<IGetListScreen>();
  constructor(
    public globals: globals,
    private dialog: MatDialog,
    private activatedRoute: ActivatedRoute,
    public service: ScreenListPermissionService,
    private serviceAlert: AlertActionService
  ) { }

  selectedModule: string = "all";
  key_search: FormControl = new FormControl("");
  loading: boolean = true;
  subs = new Subscription();
  params: any = {};
  processFlag = false;

  //-----------------TABLE VARIABLES-----------------
  table: Table<IGetListScreen, IParamGetListScreen> = {
    cols: [
      {
        title: "status",
        field: "client_tp",
        type: "custom",
        show: true,
        sort: true,
      },
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "moduleKey",
        field: "key_module",
        show: false,
        sort: true,
      },
      {
        title: "module",
        field: "name_module",
        show: true,
        sort: true,
      },
      {
        title: "screenKey",
        field: "key_screen",
        type: "custom",
        show: false,
        sort: true,
      },
      {
        title: "screen",
        field: "name_screen",
        show: true,
        sort: true,
      },
      {
        title: "link",
        field: "router_screen",
        type: "link",
        show: false,
        sort: true,
      },
      {
        title: "view",
        field: "view",
        type: "custom",
        show: true,
        sort: true,
      },
      {
        title: "add",
        field: "insert",
        type: "custom",
        show: true,
        sort: true,
      },
      {
        title: "update",
        field: "update",
        type: "custom",
        show: true,
        sort: true,
      },
      {
        title: "delete",
        field: "delete",
        type: "custom",
        show: true,
        sort: true,
      },
      {
        title: "import",
        field: "import",
        type: "custom",
        show: true,
        sort: true,
      },
      {
        title: "export",
        field: "export",
        type: "custom",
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

    data: <any>[],
    total: 0,
    lastId: this.globals.lastIdDefault,
    valueSearch: "",
  };

  table_new: Table<IRouter> = {
    cols: [
      {
        title: "status",
        field: "icon",
        type: "custom",
        show: true,
        sort: true,
      },
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "title",
        field: "title",
        show: true,
        sort: true,
      },
      {
        title: "key",
        field: "key",
        show: true,
        sort: true,
      },
      {
        title: "link",
        field: "link",
        show: true,
        sort: true,
      },
    ],

    data: <any>[],
    total: 0,
    lastId: this.globals.lastIdDefault,
    valueSearch: "",
  };

  // region loading popup
  onOpenLoading() {
    this.dialog.open(LoadingComponent, {
      disableClose: true,
      // width: "250px",
    });
  }
  onCloseLoading() {
    this.dialog.closeAll();
  }
  ngOnInit() {
    this.getList();
    this.subs.add(
      this.service.reload_data$.subscribe(() => {
        this.getList({});
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["selectingGroupId"]) {
      this.selectedModule = "all";
      this.getList();
    }
  }

  //region -------------------------- getList API FUNCTION--------------------------
  getList(sendParams: any = {}): void {
    this.table.params = {
      last_id: sendParams.lastId || this.globals.lastIdDefault,
      key_search: sendParams.keySearch,
      module: this.selectedModule,
    };
    ScreenApiService.get_list$(this.table.params, this.serviceAlert)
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

  group_name = "";

  route: Partial<IRouter> = {};

  changeSelectingModule(item: IRouter) {
    console.log("e", item);

    this.selectedModule = item.key;
    this.route = item;
    this.table_new.data = (item.data || []).filter((d) => {
      return (
        !d.group &&
        (!d.company ||
          !d.company.length ||
          d.company.includes(environment.company as CompanyName))
      );
    });
    this.getList();
    //
  }
  // region update
  update(item: any): void {
    if (this.processFlag) return;
    this.processFlag = true;
    this.onOpenLoading();

    const params = {
      // id: item[ConfigScreenPermissionGetList.id] || 0,
      // screen_id: item[ConfigScreenPermissionGetList.screen_id],
      // group_id: this.selectingGroupId,
      // view: item[ConfigScreenPermissionGetList.view],
      // insert: item[ConfigScreenPermissionGetList.insert],
      // update: item[ConfigScreenPermissionGetList.update],
      // delete: item[ConfigScreenPermissionGetList.delete],
      // import: item[ConfigScreenPermissionGetList.import],
      // export: item[ConfigScreenPermissionGetList.export],
    };

    // IO.sendRequest(
    //   permission_service.update_screen_group,
    //   Object.values(params),
    //   this.callBackUpdate,
    //   true,
    //   this.timeOutFunctUpdate
    // );
  }

  callBackUpdate = (requestInfo: any, result: any) => {
    // this.processFlag = false;
    // if (+result["proc_status"] === 1) {
    //   this.serviceAlert.updateSuccess(result["proc_message"]);
    //   const data = result["proc_data"]["rows"][0];
    //   const itemIdUpdated = data[ConfigScreenPermissionGetList.screen_id] || 0;
    //   let isHaveUpdatedItemInTable = this.table.data.some(
    //     (item: any) =>
    //       item[ConfigScreenPermissionGetList.screen_id] === itemIdUpdated
    //   );
    //   if (itemIdUpdated === 0 || !isHaveUpdatedItemInTable) {
    //     this.getList();
    //   }
    //   return;
    // }
    // this.onCloseLoading();
    // this.serviceAlert.error(result["proc_message"]);
    // this.loading = false;
  };

  timeOutFunctUpdate = (e: any) => {
    this.serviceAlert.errorTimeout();
    this.processFlag = false;
  };
  isCheckAll(item: IGetListScreen) {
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
  clickCheckAll(item: IGetListScreen) {
    const check = this.isCheckAll(item);
    const valueAction = check === "1" ? "0" : "1";
    item["view"] = valueAction;
    item["insert"] = valueAction;
    item["update"] = valueAction;
    item["delete"] = valueAction;
    item["import"] = valueAction;
    item["export"] = valueAction;
    ScreenApiService.change_permission$(item, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.processFlag = false;
          this.onCloseLoading();
        })
      )
      .subscribe((res) => { });
  }
  changePermission(item: IGetListScreen, field: string) {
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

    ScreenApiService.change_permission$(item, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.processFlag = false;
          this.onCloseLoading();
        })
      )
      .subscribe((res) => { });
  }

  isExistScreen(item: IRouter): boolean {
    return (
      (this.table.list_original || []).some((d) => {
        return item.group || d.key_screen == item.key;
      }) 
    );
  }

  isExistScreenSys(item: IGetListScreen): boolean {
    return (
      (this.table_new.data || []).some((d) => {
        return d.key == item.key_screen;
      }) 
    );
  }

  clickAdd(item: IRouter): void {
    this.onUpdate.emit({
      client_tp: "04",
      key_module: this.selectedModule,
      key_screen: item.key,
      name_screen: item.title,
      router_screen: item.link,
    });
  }
}
