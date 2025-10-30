import { Component } from "@angular/core";
import { finalize, take } from "rxjs/operators";
import { IParamGetList } from "~/services/api";
import { IWorkTime, IWorkTimeType } from "~/services/api/config";
import { Config_WorkTime_TypeService } from "~/services/api/config/config_worktime_type.service";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { globals } from "~/common-globals";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert";
import { Subscription } from "rxjs";
import { Table } from "~/utils/models/table.interface";
import { DateUtils } from "~/utils";
import { Config_Break_Time_Service } from "~/services/api/config/config-calendar/config_break_time.service";
import { ConfigWorkTimeType_Process } from "../process/process.component";
import { ConfigBreakTime_Process } from "../process-break-time/process.component";


@Component({
  selector: "app-get-list-config-worktime",
  templateUrl: "./get-list.component.html",
  styleUrls: ["./get-list.component.scss"],
})
export class ConfigWorkTime_GetList {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  dataBreakTime: IWorkTime[];
  lastIdDefault = 0;
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams: any = {};
  table: Table<IWorkTimeType, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "NameWorkTimeType",
        field: "nameWorkTimeType",
        show: true,
        sort: false,
      },
      {
        title: "startTime",
        field: "start_time",
        type: "time",
        show: true,
        sort: false,
      },
      {
        title: "endTime",
        field: "end_time",
        type: "time",
        show: true,
        sort: false,
      },
      {
        title: "SalaryCoefficient",
        field: "salary_coefficient",
        show: true,
        sort: false,
      },
      { title: "note", field: "note", show: true, sort: false },
      {
        title: "createDate",
        field: "create_date",
        type: "date",
        show: true,
        sort: false,
      },
      // { title: 'Create User Id', field: 'create_user_id', show: true, sort: false },
      {
        title: "createName",
        field: "create_user_name",
        show: true,
        sort: false,
      },
      {
        title: "dateUpdate",
        field: "update_date",
        type: "date",
        show: true,
        sort: false,
      },
      // { title: 'Update User Id', field: 'update_user_id', show: true, sort: false },
      {
        title: "updateName",
        field: "update_user_name",
        show: true,
        sort: false,
      },
      { title: "action", field: "action", show: true, sort: false },
    ],
    data: [],
    total: 0,
    lastId: 9999999999,
    valueSearch: "",
  };

  ngOnInit(): void {
    this.getList({});
    this.getListBreakTime({});
  }
  formatTime(time: string): string {
    if (!time) return "--:--";
    return DateUtils.formatDate({
      date: time,
      formatIn: "HHmm",
      formatOut: "HH:mm",
    });
  }
  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
  //==========================GET LIST==========================
  getList = (sendParams: Partial<IParamGetList>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
    };
    Config_WorkTime_TypeService.get_list$(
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
  //==========================GET LIST==========================
  getListBreakTime = (sendParams: Partial<IParamGetList>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
    };
    Config_Break_Time_Service.get_list$(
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
        this.dataBreakTime = res.data ?? [];
      });
  };
  //=========================== PROCESS ===========================
  onProcess(item: Partial<IWorkTimeType>) {
    const dialogRef = this.dialog.open(ConfigWorkTimeType_Process, {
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
  onOpenPopupConfirmDelete(item: IWorkTimeType): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDeleteAccount",
        action: "delete",
        params: {
          titleMessage: "",
          name: item.nameWorkTimeType,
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
        //console.log("id:",item.id);
        Config_WorkTime_TypeService.delete$(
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
  onDelete(item: IWorkTime) {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDeleteAccount",
        action: "delete",
        params: {
          titleMessage: "",
          name: item.title,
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
        //console.log("id:",item.id);
        Config_Break_Time_Service.delete$(
          { id: item.id },
          this.alertActionService
        )
          .pipe(
            take(1),
            finalize(() => {})
          )
          .subscribe(() => {
            this.getListBreakTime({});
          });
      })
    );
  }
  onProcessTime(id: number, item?: any) {
    // console.log("id", id)
    // console.log("item", item)
    const dialogRef = this.dialog.open(ConfigBreakTime_Process, {
      width: "400px",
      disableClose: true,
      data: { item: item, id: id },
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result: any) => {
        if (result == true) {
          this.getListBreakTime({});
        }
      });
  }
}
