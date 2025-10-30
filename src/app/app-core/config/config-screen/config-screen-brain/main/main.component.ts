import { Component, Input, OnDestroy, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { Subscription } from "rxjs";
import { finalize, take, debounceTime } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ComponentLoadingDialog } from "~/component/alert/loading-dialog/alert-message.component";
import { IO, keys, title } from "../config-screen-brain.enum";
import { IGetListGroupScreen } from "~/services/api/permission/group-screen/group-screen.key.interface";
import {
  IParamGetListScreenGroup,
  IParamProcessScreenGroup,
} from "~/services/api/permission/group-screen/group-screen.params.interface";
import { Table } from "~/utils/models/table.interface";
import { ScreenGroupPermissionService } from "~/services/api/permission/group-screen/group-screen.service";
import { Hrm_DepartmentService } from "~/services/api/hrm/department.service";
import { IDepartment } from "~/services/api/hrm";
import { IParamInsertConfigScreenBrain } from "~/services/api/config/config-screen/config_screen.interface";
import { Config_Screen_Service } from "~/services/api/config/config-screen/config_screen.service";

@Component({
  selector: "app-permission-by-groups",
  templateUrl: "./main.component.html",
  styleUrls: ["./main.component.scss"],
})
export class GetListConfigScreenBrainComponent implements OnInit, OnDestroy {
  public dataList: any = [];
  public loading: boolean = true;
  public flags: boolean = true;
  readonly keys = keys;
  readonly title: any = title;
  @Input("hrm_department_id") hrm_department_id: number = 0;
  @Input("checked") checked: number = 0;


  // receiveGroupId(e: number) {
  //   this.hrm_department_id = e;
  //    this.loadCheckedDepartments(e); 
  //   this.getList(e);
  // }

  receiveGroupId(screen_id: number) {
  this.hrm_department_id = screen_id; 
  this.loading = true;

  this.loadCheckedDepartments(screen_id);

  setTimeout(() => {
    this.getList(); 
  }, 300);
}


  keyModule = "all";
  // changeSelectingModule(key: string): void {
  //   console.log(key);
  //   this.keyModule = key;
  //   this.getList();
  // }

  public table: Table<IDepartment, any> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "codeDepartment",
        field: "code",
        show: true,
        sort: true,
        translate:true,
      },

      {
        title: "nameDepartment",
        field: "name",
        show: true,
        sort: true,
        translate:true,

      },
      {
        title: "action",
        field: "action",
        type: "action",
        show: true,
        sort: true,
      },
    ],
    lastId: 9999999999999999,
    data: [],
    total: 0,
  };

  // isChecked(value: any): boolean {
  //   let isChecked = false;
  //   if (value === "1") isChecked = true;
  //   else if (value === "0") isChecked = false;
  //   else if (!value) isChecked = false;
  //   else isChecked = false;
  //   return isChecked;
  // }
checkedDepartmentIds: number[] = [];
loadCheckedDepartments(screen_id: number): void {
  this.loading = true;
  Config_Screen_Service.get_checked_list$({
    lastId: 9999999999999999,
    keySearch: '',
    screen_id
  }, this.servicerAlert)
    .pipe(
      take(1),
      finalize(() => this.loading = false)
    )
    .subscribe(res => {
      this.checkedDepartmentIds = res.data.map(d => Number(d.department_id));
    });
}

  public processFlag = false;
  // region changePermission
  changePermission(item: any, field: string) {
    const params: IParamInsertConfigScreenBrain= {
      screen_id: item["id"],
      department_id: this.hrm_department_id,
      //checked: this.checked,
    };
    Config_Screen_Service.insert_detail$(params, this.servicerAlert)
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
    if (!this.hrm_department_id && !this.processFlag) return;
    this.onOpenLoading();

    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault || 99999999999999,
      key_search: sendParams.keySearch || "",
      hrm_department_id: this.hrm_department_id,
      //module: this.keyModule || "",
    };

    Hrm_DepartmentService.get_list$(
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
  // isCheckAll(item: any) {
  //   if (item["view"] == "0") return "0";
  //   else if (item["view"] == "1") {
  //     if (
  //       item["insert"] === "0" ||
  //       item["update"] === "0" ||
  //       item["delete"] === "0" ||
  //       item["import"] === "0" ||
  //       item["export"] === "0"
  //     ) {
  //       return "2";
  //     } else {
  //       return `1`;
  //     }
  //   } else return "0";
  // }
  isCheckAll(item: any): string {
  return this.checkedDepartmentIds.includes(item.id) ? '1' : '0';
}

//   clickCheckAll(item: any): void {
//   const isChecked = this.checkedDepartmentIds.includes(item.id);

//   const params: IParamInsertConfigScreenBrain = {
//     screen_id: item.id,
//     department_id: this.hrm_department_id,            
//   };

//   Config_Screen_Service.insert_detail$(params, this.servicerAlert)
//     .pipe(
//       take(1),
//       finalize(() => {
//         this.processFlag = false;
//         this.onCloseLoading();
//       })
//     )
//     .subscribe(() => {
//       if (!isChecked) {
//         this.checkedDepartmentIds.push(item.id);
//       } else {
//         this.checkedDepartmentIds = this.checkedDepartmentIds.filter(id => id !== item.id);
//       }
//     });
// }
clickCheckAll(item: any): void {
  const isChecked = this.checkedDepartmentIds.includes(item.id);

  const screen_id = this.hrm_department_id; // ID màn hình đang chọn
  const department_id = item.id; // ID phòng ban được thao tác

  // Ghi log thông tin
  console.log('item.id:', item.id);
  console.log('item.screen_id:', item.screen_id);
  console.log('department_id:', department_id);
  console.log('item.department_id:', item.department_id);
  console.log('screen_id:', screen_id);
  console.log('hrm_department_id:', this.hrm_department_id);
  console.log('full item:', item);

  const params: IParamInsertConfigScreenBrain = {
    screen_id: screen_id,
    department_id: department_id,
  };

  this.onOpenLoading();

  Config_Screen_Service.insert_detail$(params, this.servicerAlert)
    .pipe(
      take(1),
      finalize(() => this.onCloseLoading())
    )
    .subscribe(() => {
      if (!isChecked) {
        this.checkedDepartmentIds.push(department_id);
      } else {
        this.checkedDepartmentIds = this.checkedDepartmentIds.filter(id => id !== department_id);
      }
    });
}


  /* =========================== UPDATE =========================== */
}
