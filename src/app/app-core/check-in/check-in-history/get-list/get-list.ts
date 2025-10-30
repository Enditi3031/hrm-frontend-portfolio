import { Component, Input, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatTableDataSource } from "@angular/material/table";
import { Router } from "@angular/router";
import * as moment from "moment";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";
import { IWorktimeStaff } from "~/services/api/checkin/worktime-staff.interface";
import { Checkin_Service } from "~/services/api/checkin/worktime-staff.service";
import { Table } from "~/utils/models/table.interface";

import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { ProcessComponent } from "../process/process.component";
import { ExcelService } from "~/services/export/export-excel.service";
import { environment } from "src/environments/environment";
import { TranslateService } from "@ngx-translate/core";
import { DateUtils } from "~/utils";

@Component({
  selector: "app-worktime-staff",
  templateUrl: "./get-list.html",
})
export class WorktimeStaffHistoryComponent implements OnInit {
  viewDate: Date = new Date();
  view: string = "month";

  isShowingAll: boolean = false;
  currentMonth: string = "";
  daysInMonth: string[] = [];
  noDataMessage: string = "";
  isLoading = false;
  dateFilter: any;
  moment = moment;

  selectedDay: Date | null = null;
  staffSearch: string = "";

  @Input() excelCols: any;
  @Input() titleList = "";
  @Input() hinNameExcel = "";
  @Input() isShowHiddenTypeCurrency = false;

  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService,
    private _translate: TranslateService,
    private ExcelService: ExcelService
  ) {}

  loading = false;
  flags = true;
  subs = new Subscription();
  sendParams = {};
  dataSource = new MatTableDataSource<IWorktimeStaff>([]);
  table: Table<IWorktimeStaff, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "staffName", field: "staff_name", show: true, sort: true },
      {
        title: "workDate",
        field: "work_date",
        type: "date",
        show: true,
        sort: true,
      },
      { title: "shiftName", field: "shift_name", show: true, sort: true },
      {
        title: "checkInTime",
        field: "check_in_time",
        type: "datetime",
        show: true,
        sort: true,
      },
      {
        title: "checkOutTime",
        field: "check_out_time",
        type: "datetime",
        show: true,
        sort: true,
      },
      {
        title: "timeStartMod",
        field: "time_start_mod",
        type: "time",
        show: true,
        sort: true,
      },
        {
        title: "timeEndMod",
        field: "time_end_mod",
        type: "time",
        show: true,
        sort: true,
      },
      {
        title: "reasonStartMod",
        field: "reason_start_mod",
        show: true,
        sort: false,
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
    this.loading = true;

    if (this.isShowingAll) {

      const params = {
        lastId: Number(
          sendParams.lastId || this.globals.lastIdDefault || 999999999999999
        ),
        month: this.currentMonth,
      };

      Checkin_Service.get_staff_worktime$(params, this.alertActionService)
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
    } else {
    
      const params = {
        lastId: Number(
          sendParams.lastId || this.globals.lastIdDefault || 999999999999999
        ),
        month: this.currentMonth,
      };

      Checkin_Service.get_staff_worktime$(params, this.alertActionService)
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
    }
  };

  getDisplayMonthYear(): string {
    if (this.isShowingAll) {
      return "-/-";
    }
    return moment(this.viewDate).format("MM - YYYY");
  }

  onPreviousMonth(): void {
    if (this.isShowingAll) {
      this.viewDate = moment().subtract(1, "month").toDate();
      this.isShowingAll = false;
    } else {
      this.viewDate = moment(this.viewDate).subtract(1, "month").toDate();
    }
    this.updateCurrentMonth();

    this.getList({});
  }

  onNextMonth(): void {
    if (this.isShowingAll) {
      this.viewDate = new Date();
      this.isShowingAll = false;
    } else {
      this.viewDate = moment(this.viewDate).add(1, "month").toDate();
    }
    this.updateCurrentMonth();

    this.getList({});
  }

  onToday(): void {
    this.viewDate = new Date();
    this.isShowingAll = false;
    this.updateCurrentMonth();
    this.table.data = [];
    this.table.lastId = this.globals.lastIdDefault;
    this.getList({});
  }

  private updateCurrentMonth(): void {
    this.currentMonth = moment(this.viewDate).format("YYYYMM");
  }
  onToggleShowAll(): void {
    this.isShowingAll = true;
    this.currentMonth = "";
    this.table.data = [];
    this.table.lastId = this.globals.lastIdDefault;
    this.getList({});
  }

  onProcess(item: Partial<IWorktimeStaff>) {
    const dialogRef = this.dialog.open(ProcessComponent, {
      width: "600px",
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

  onOpenPopupConfirmDelete(item: IWorktimeStaff): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDeleteCheckIn",
        action: "delete",
        params: {
          titleMessage: "",
          id: +item.id,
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
        Checkin_Service.delete$({ id: +item.id }, this.alertActionService)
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

  onStaffSearch() {
    this.table.data = [];
    this.table.lastId = this.globals.lastIdDefault;
    this.getList({});
  }

  formatTime(time: string): string {
    if (!time) return "--:--:--";
    return DateUtils.formatDate({
      date: time,
      formatIn: "HHmmss",
      formatOut: "HH:mm:ss",
    });
  }
  formatDate(date: string, start?: string, end?: string): string {
    if (!date) return "--/--/----";
    if (date.length >= 8) {
      return moment(date, start || "YYYYMMDD").format(end || "DD/MM/YYYY");
    } else {
      return date;
    }
  }

  formatDateTime(date: string, start?: string, end?: string): string {
    if (!date) return "--/--/----";
    return moment(date, start || "YYYYMMDDHHmmss").format(
      end || "DD/MM/YYYY HH:mm:ss"
    );
  }
  isShowCode(col: any): boolean {
    return true;
  }

  excel = {
    cols: [],
    data: <any>[],
    export: () => {
      this.excel.cols =
        this.excelCols && this.excelCols?.length > 0
          ? this.excelCols
          : this.table.cols;

      const excelFileName =
        (environment.company || "") +
        "_" +
        this._translate.instant(this.titleList || "Worktime") +
        (this.hinNameExcel ? "_" + this.hinNameExcel : "");

      const field_date: any[] = this.table.cols.filter((item: any) => {
        return (
          item.type == "date" || item.type == "datetime" || item.type == "time"
        );
      });
      let dt: any = [];

      dt = JSON.parse(JSON.stringify(this.table.data));
      dt = dt.map((item: any) => {
        const newItem = { ...item };
        this.table.cols.forEach((col: any) => {
          if (col.type === "worktime" && newItem[col.field]) {
            const worktime = newItem[col.field];

            const checkInTime =
              worktime.check_in_time && worktime.check_in_time !== "-"
                ? moment(worktime.check_in_time, "YYYYMMDDHHmmss").format(
                    "HH:mm"
                  )
                : "-";
            const checkOutTime =
              worktime.check_out_time && worktime.check_out_time !== "-"
                ? moment(worktime.check_out_time, "YYYYMMDDHHmmss").format(
                    "HH:mm"
                  )
                : "-";
            newItem[col.field] = `Vào: ${checkInTime} Ra: ${checkOutTime}`;
          } else if (col.type === "time" && newItem[col.field]) {
            newItem[col.field] = this.formatTime(newItem[col.field]);
          } else if (col.type === "date" && newItem[col.field]) {
            newItem[col.field] = this.formatDate(
              newItem[col.field],
              "YYYYMMDD",
              "YYYY/MM/DD"
            );
          } else if (col.type === "datetime" && newItem[col.field]) {
            newItem[col.field] = this.formatDateTime(
              newItem[col.field],
              "YYYYMMDDHHmmss",
              "YYYY/MM/DD HH:mm:ss"
            );
          }
        });
        return newItem;
      });

      let col: any = [];
      col = col.concat(Array.from(this.excel.cols));
      col = col
        .filter((c: any) => {
          return c.field != "checkbox" && c.field != "action";
        })
        .map((item: any) => {
          return {
            ...item,
            title:
              this._translate.instant(item.title || "") +
              (!item.hinTitle
                ? ""
                : ` (${this._translate.instant(item.hinTitle || "")})`),
            show:
              !item.show ||
              (this.isShowHiddenTypeCurrency && !this.isShowCode(item))
                ? false
                : true,
          };
        });

      this.ExcelService.ini(col, dt, excelFileName);
    },
  };
}
