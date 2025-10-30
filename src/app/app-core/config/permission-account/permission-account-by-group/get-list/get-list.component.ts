import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
} from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { ActivatedRoute, Router } from "@angular/router";
import { Subscription } from "rxjs";
import { debounceTime, finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { Hrm_StaffService, IWorktimeTarget } from "~/services/api/hrm";
import { Table } from "~/utils/models/table.interface";
import { ProcessComponent } from "../process/process.component";
import { IParamProcessUserGroup } from "~/services/api/permission/group-user/group-user.params.interface";
import { UserGroupPermissionService } from "~/services/api/permission/group-user/group-user.service";
import { IParamGetListByGroup } from "~/services/api";
import { IAccountPms } from "~/services/api/admin";
import { Admin_AccountService } from "~/services/api/admin/account.service";

@Component({
  selector: "app-get-list-worktime-target",
  templateUrl: "./get-list.component.html",
})
export class GetListComponent implements OnInit, OnDestroy, OnChanges {
  @Input() groupId: number = 0;
  private subs = new Subscription();
  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    private activatedRoute: ActivatedRoute,
    private alertActionService: AlertActionService
  ) {}
  dataList: IWorktimeTarget[] = [];
  loading = true;
  btnAdd = {
    label: "add",
    disabled: false,
    color: "primary",
    bage: 0,
    icon: "add",
    loading: false,
  };
  table: Table<IAccountPms, IParamGetListByGroup> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "staffCode",
        field: "staff_code",
        type: "QR",
        qr_id: "id",
        qr_name: "name",
        show: true,
        sort: true,
      },
      { title: "fullName", field: "name", show: true, sort: true },
      { title: "phone", field: "phone", show: true, sort: true },
      { title: "email", field: "email", show: false, sort: true },
      { title: "department", field: "department_name", show: true, sort: true },
      { title: "position", field: "position_name", show: true, sort: true },
      // { title: "team", field: "team_name", show: true, sort: true },
      {
        title: "action",
        field: "action",
        type: "action",
        show: true,
        sort: true,
      },
    ],
    data: [],
    total: 0,
    lastId: 99999999999999999,
    valueSearch: "",
  };
  ngOnInit(): void {}
  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes["groupId"] && !changes["groupId"].firstChange) {
      this.subs.add(
        this.activatedRoute.url
          .pipe(debounceTime(500))
          .subscribe((params: any) => {
            this.getList({});
          })
      );
    }
  }
  /* =========================== GET LIST =========================== */
  getList = (sendParams: Partial<IParamGetListByGroup> = {}) => {
    this.table.params = {
      lastId: sendParams.lastId || 999999999999999999,
      keySearch: sendParams.keySearch,
      group_id: this.groupId,
      status: "1",
    };
    Admin_AccountService.get_list_pms_by_group$(
      this.table.params,
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.table.data = res.data;
        this.table.total = res.rowTotal;
        this.table.lastId = res.lastId;
      });
  };
  /* =========================== DELETE =========================== */
  onRemove(item: IAccountPms) {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      width: "450px",
      data: {
        message: "alertRemoveUserPms",
        action: "delete",
        // params: {
        //   titleMessage: "worktime-target",
        //   name: item.name,
        // },
        icon: "question_mark",
      },
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result) => {
        if (result && result == true) {
          this.postRemove(item.id);
        }
      });
  }
  postRemove = (id: number) => {
    const params: IParamProcessUserGroup = {
      group_id: this.groupId,
      user_id: id,
      status: "0",
    };
    UserGroupPermissionService.process$(params, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.getList();
      });
  };
  /* =========================== UPDATE =========================== */
  onProcess() {
    const dialogRef = this.dialog.open(ProcessComponent, {
      width: "1000px",
      disableClose: true,
      data: this.groupId,
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result) => {
        if (result == true) {
          this.getList();
        }
      });
  }
}
