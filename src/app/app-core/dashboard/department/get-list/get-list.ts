import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { MatTableDataSource } from "@angular/material/table";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { Subscription } from "rxjs";
import { IDepartment } from "~/services/api/hrm/hrm.interface";
import { IParamGetList } from "~/services/api/param.interface";
import { Table } from "~/utils/models/table.interface";
import { take, finalize } from "rxjs/operators";
import { ProcessComponent } from "../process/process.component";
import { Hrm_DepartmentService } from "~/services/api/hrm/department.service";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";

@Component({
  selector: "app-department",
  templateUrl: "./get-list.html",
  styleUrls: [],
})
export class DepartmentGetListComponent implements OnInit {
  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}

  loading = false;
  flags = true;
  subs = new Subscription();
  sendParams = {};
  dataSource = new MatTableDataSource<IDepartment>([]);
  table: Table<IDepartment, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "code", field: "code", show: true, sort: true },
      { title: "nameDepartment", field: "name", show: true, sort: true },

      { title: "parent_name", field: "parent_name", show: true, sort: true },
      {
        title: "lastUpdateUsername",
        field: "last_update_username",
        show: true,
        sort: true,
      },
      {
        title: "updateTime",
        field: "update_time",
        type: "datetime",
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
    data: [],
    total: 0,
    lastId: 999999999999,
    valueSearch: "",
  };

  ngOnInit(): void {
    this.getList({});
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  getList = (sendParams: Partial<IParamGetList>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
    };
    Hrm_DepartmentService.get_list$(this.table.params, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.table.data = res.data;
        this.dataSource.data = res.data;
        this.table.total = res.rowTotal;
        this.table.lastId = res.lastId;
      });
  };

  onProcess(item: Partial<IDepartment>) {
    const dialogRef = this.dialog.open(ProcessComponent, {
      width: "400px",
      disableClose: true,
      data: item,
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result: any) => {
        if (result == true) {
          this.getList({});
        }
      });
  }

  onOpenPopupConfirmDelete(item: IDepartment): void {
    // Logic xóa
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDeleteDepartment",
        action: "delete",
        params: {
          titleMessage: "",
        
        },
        icon: "question_mark",
      },
    });
    this.subs.add(
      dialogRef.afterClosed().subscribe((result: any) => {
        if (!result) {
          dialogRef.close();
          return;
        }
        Hrm_DepartmentService.delete$({ id: item.id }, this.alertActionService)
          .pipe(
            take(1),
            finalize(() => {})
          )
          .subscribe(() => {
            this.getList({});
          });
      })
    );
  }
}
