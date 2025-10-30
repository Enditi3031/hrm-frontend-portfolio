import { Component, Input } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";

import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";

import { Table } from "~/utils/models/table.interface";

import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IPositionAllowance } from "~/services/api/category/position-allowance.interface";
import { PositionAllowance_Service } from "~/services/api/category/position-allowance.service";
import { Config_PositionAllowanceProcess } from "../process/process";

@Component({
  selector: "app-main-position-allowance",
  templateUrl: "./main.component.html",
})
export class MainPositionAllowanceComponent {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  public id: number = 0;
  lastIdDefault = 0;
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams: any = {};
  table: Table<IPositionAllowance, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "namePosition",
        field: "position_name",
        show: true,
        sort: true,
      },
      {
        title: "allowanceName",
        field: "config_allowance_name",
        show: true,
        sort: true,
      },
      {
        title: "createdAt",
        field: "create_time",
        show: true,
        sort: true,
        type: "date",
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
    lastId: 9999999999,
    valueSearch: "",
  };

  ngOnInit(): void {
    this.getList({});
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
  //==========================GET LIST CONFIG BANK==========================
  getList = (sendParams: Partial<IParamGetList>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
      hrm_position_id: this.id ?? 0,
    };
    PositionAllowance_Service.get_by_position$(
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
        this.table.data = res.data ?? [];
        this.table.total = res.rowTotal ?? 0;
        this.table.lastId = res.lastId;
      });
  };

  receiveGroupId(e: number) {
    this.id = e;
    console.log("id_staff", this.id);
    this.getList({});
  }
  onProcess(item: IPositionAllowance) {
    const dialogRef = this.dialog.open(Config_PositionAllowanceProcess, {
      width: "500px",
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
  onOpenPopupConfirmDelete(item: IPositionAllowance) {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "",
          name: "",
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
        PositionAllowance_Service.delete$(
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
