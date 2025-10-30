import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { ActivatedRoute, Router } from "@angular/router";
import { Subscription } from "rxjs";
import { debounceTime } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { ConfigUsersInGroupGetList } from "~/utils/constant/key/config";
import { ScreenModule } from "~/utils/constant/key/modules";
import { permission_service } from "~/utils/constant/service/permission";
import { Table } from "~/utils/models/table.interface";
import { IO } from "~/utils/sendRequest";
import { AddUserToGroupComponent } from "./add-user-to-group-dialog/add-user-to-group-dialog.component";

interface ListParams {
  lastId?: number;
  code?: string;
  type?: string;
}

@Component({
  selector: "app-list-user-permission-by-group",
  templateUrl: "./list-user-permission-by-group.component.html",
  styleUrls: ["./list-user-permission-by-group.component.scss"],
})
export class ListListUserPermissionByGroupComponent
  implements OnInit, OnChanges
{
  @Input() permissionLevel: string = "0";
  @Input("selectingGroupId") selectingGroupId: number = 0;

  constructor(
    public router: Router,
    public globals: globals,
    private dialog: MatDialog,
    private activatedRoute: ActivatedRoute,
    private serviceAlert: AlertActionService
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["selectingGroupId"]) {
      this.selectedModule = "all";
      this.getList();
    }
  }

  modules: string[] = ["all", ...Object.keys(ScreenModule)];
  icons: string[] = [
    "sort",
    ...Object.values(ScreenModule).map((item: any) => item.icon),
  ];

  selectedModule: string = "all";
  f_radio = new FormControl(1);
  data_radio = [
    { name: "Tất cả", value: 1 },
    { name: "Đã phân quyền", value: 2 },
    { name: "Chưa phân quyền", value: 3 },
    { name: "Hỗn hợp", value: 4 },
  ];

  key_search: FormControl = new FormControl("");
  keys = ConfigUsersInGroupGetList;

  onSearch() {
    const params: ListParams = {
      code: this.key_search.value,
    };
    this.getList(params);
  }

  objectOutput(e: any) {
    console.log("objectOutput", e);
  }

  loading: boolean = true;

  subs = new Subscription();

  //-----------------TABLE VARIABLES-----------------

  params: any = {};

  table: Table = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "userName",
        field: ConfigUsersInGroupGetList.user_nm,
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
        field: ConfigUsersInGroupGetList.company_nm,
        show: true,
        sort: true,
      },
      {
        title: "branch",
        field: ConfigUsersInGroupGetList.branch_nm,
        show: true,
        sort: true,
      },
      {
        title: "agency",
        field: ConfigUsersInGroupGetList.agency_nm,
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

  ngOnInit() {
    this.subs.add(
      this.activatedRoute.url
        .pipe(debounceTime(500))
        .subscribe((params: any) => {
          this.onSearch();

          this.loading = false;
        })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  //----------------DOM EVENT FUNCTION----------------

  clickDisabled(): void {
    console.log("Disabled do not log");
  }

  clickDelete(item: any, index: number): void {
    let dialogRef = this.dialog.open(ComponentAlertDialog, {
      width: "450px",
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "land",
          name: item[ConfigUsersInGroupGetList.user_nm],
        },
        icon: "question_mark",
      },
    });
    dialogRef.afterClosed().subscribe((result: any) => {
      if (result && result == true) {
        this.deleteSubmit(item[ConfigUsersInGroupGetList.user_group_id], index);
      }
    });
  }
  //--------------------------API FUNCTION--------------------------

  getList(params: ListParams = {}): void {
    if (this.selectingGroupId === 0) return;
    this.params = {
      group_id: this.selectingGroupId,
      last_id: params.lastId ?? this.globals.lastIdDefault,
      key_search: params.code ?? "",
      // module_key: this.selectedModule === 'all' ? '' : this.selectedModule,
      // filter_condition: '',
      // code: `${params.code ?? ""}`,
      // lastId: params.lastId ?? this.globals.lastIdDefault,
    };
    IO.sendRequest(
      permission_service.get_users_in_group,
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
      // Xử lý thành công
      const data: any[] = result["proc_data"]["rows"];

      this.table.data = data;

      this.table.total = result["proc_data"]["rowTotal"];
      if (data.length)
        this.table.lastId =
          data[data.length - 1][ConfigUsersInGroupGetList.user_group_id];
      return;
    }
    this.serviceAlert.error(result["proc_message"]);
  };

  deleteSubmit(id: number, index: number): void {
    IO.sendRequest(
      permission_service.delete_user_group,
      [id],
      this.callBackDeleteSubmit,
      true,
      this.timeOutFunct
    );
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

  changeSelectingModule(item: string) {
    this.selectedModule = item;
    this.getList();
  }

  processFlag = false;
  update(item: any): void {
    if (this.processFlag) return;
    this.processFlag = true;

    const params = {
      // id: item[ConfigUsersInGroupGetList.id] || 0,
      // screen_id: item[ConfigUsersInGroupGetList.screen_id],
      // group_id: this.selectingGroupId,
      // view: item[ConfigUsersInGroupGetList.view],
      // insert: item[ConfigUsersInGroupGetList.insert],
      // update: item[ConfigUsersInGroupGetList.update],
      // delete: item[ConfigUsersInGroupGetList.delete],
      // import: item[ConfigUsersInGroupGetList.import],
      // export: item[ConfigUsersInGroupGetList.export],
    };

    IO.sendRequest(
      permission_service.update_screen_group,
      Object.values(params),
      this.callBackUpdate,
      true,
      this.timeOutFunctUpdate
    );
  }

  callBackUpdate = (requestInfo: any, result: any) => {
    // const itemIdUpdated = result["proc_data"]["rows"][0][ConfigUsersInGroupGetList.screen_id] || 0;
    // let isHaveUpdatedItemInTable = this.table.data.some((item: any) => item[ConfigUsersInGroupGetList.screen_id] === itemIdUpdated);
    // if (itemIdUpdated === 0 || !isHaveUpdatedItemInTable) {
    //   this.getList();
    // }
    // this.processFlag = false;
    // if (+result["proc_status"] === 1) {
    //   this.serviceAlert.updateSuccess(result["proc_message"]);
    //   return;
    // }
    // this.serviceAlert.error(result["proc_message"]);
    // this.loading = false;
  };

  timeOutFunctUpdate = (e: any) => {
    this.serviceAlert.errorTimeout();
    this.processFlag = false;
  };

  changePermission(item: any, field: string) {
    // const newValue = item[field] === '1' ? '0' : '1';
    // item[field] = newValue;
    // if (item[ConfigUsersInGroupGetList.view] === '2') item[ConfigUsersInGroupGetList.view] = '0';
    // if (item[ConfigUsersInGroupGetList.insert] === '2') item[ConfigUsersInGroupGetList.insert] = '0';
    // if (item[ConfigUsersInGroupGetList.update] === '2') item[ConfigUsersInGroupGetList.update] = '0';
    // if (item[ConfigUsersInGroupGetList.delete] === '2') item[ConfigUsersInGroupGetList.delete] = '0';
    // if (item[ConfigUsersInGroupGetList.import] === '2') item[ConfigUsersInGroupGetList.import] = '0';
    // if (item[ConfigUsersInGroupGetList.export] === '2') item[ConfigUsersInGroupGetList.export] = '0';
    // if (field === ConfigUsersInGroupGetList.view) {
    //   if (newValue === '0') {
    //     item[ConfigUsersInGroupGetList.insert] = '0';
    //     item[ConfigUsersInGroupGetList.update] = '0';
    //     item[ConfigUsersInGroupGetList.delete] = '0';
    //     item[ConfigUsersInGroupGetList.import] = '0';
    //     item[ConfigUsersInGroupGetList.export] = '0';
    //   }
    // } else {
    //   if (newValue === '1') {
    //     item[ConfigUsersInGroupGetList.view] = '1';
    //   }
    // }
    // this.update(item);
  }

  handleShowAddUserToGroupDialog() {
    let dialogRef = this.dialog.open(AddUserToGroupComponent, {
      width: "800px",
      data: {
        group_id: this.selectingGroupId,
      },
    });
    dialogRef.afterClosed().subscribe((result: any) => {
      if (result && result == true) {
        this.onSearch();
      }
    });
  }
}
