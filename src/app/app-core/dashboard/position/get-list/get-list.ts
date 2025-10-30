import { IConfigScreen } from "./../../../../services/api/config/config-screen/config_screen.interface";
import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert";
import { globals } from "~/common-globals";
import { Subscription } from "rxjs";
import { Table } from "~/utils/models/table.interface";
import { IPosition } from "~/services/api/hrm/hrm.interface";
import { IParamGetList } from "~/services/api";
import {Hrm_PositionService } from "~/services/api/hrm/position.service";
import { finalize, take } from "rxjs/operators";
import { ProcessComponent } from "../process/process.component";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";

@Component({
  selector: "app-position",
  templateUrl: "./get-list.html",
  styleUrls: [],
})
export class PositionGetListComponent implements OnInit {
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
  table: Table<IPosition, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "code", field: "code", show: true, sort: true },
      { title: "namePosition", field: "name", show: true, sort: true },
      { title: "parent_name", field: "parent_name", show: true, sort: true },
      
      {
        title: "lastUpdateUsername",
        field: "last_update_user",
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
    Hrm_PositionService.get_list$(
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

  onProcess(item: Partial<IPosition>) {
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

  onOpenPopupConfirmDelete(item: IPosition): void {
    // Logic xóa
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDeletePosition",
        action: "delete",
        params: {
          titleMessage: "",
          name: item.name,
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
        Hrm_PositionService.delete$(
          { id: item.id },
          this.alertActionService
        )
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
