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
import {
  IWorktimeStaff,
  IWorktimeStaffWithList,
} from "~/services/api/checkin/worktime-staff.interface";
import { Checkin_Service } from "~/services/api/checkin/worktime-staff.service";
import { Table } from "~/utils/models/table.interface";
import { ProcessComponent } from "../process/process.component";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { DateUtils } from "~/utils";
import { environment } from "src/environments/environment";
import { TranslateService } from "@ngx-translate/core";
import { ExcelService } from "~/services/export/export-excel.service";

@Component({
  selector: "app-checkin-hik",
  templateUrl: "./get-list.html",
})
export class WorktimeStaffComponent implements OnInit {
  tableComponent: any;
  export() {
    throw new Error("Method not implemented.");
  }
  viewDate: Date = new Date();
  view: string = "month";
  isCheckedJPY = true;
  isCheckedVND = false;
  isCheckedUSD = false;

  @Input() excelCols: any;
  @Input() titleList = "";
  @Input() hinNameExcel = "";
  @Input() isShowHiddenTypeCurrency = false;

  isLoading = false;
  dateFilter: any;
  moment = moment;
  isShowingAll: boolean = false;
  currentMonth: string = "";
  daysInMonth: string[] = [];
  noDataMessage: string = "";
  showFilter: boolean = false;

  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    private _translate: TranslateService,
    private ExcelService: ExcelService,
    private alertActionService: AlertActionService
  ) {}

  loading = false;
  subs = new Subscription();
  sendParams = {};
  dataSource = new MatTableDataSource<IWorktimeStaff>([]);
  table: Table<IWorktimeStaff, IParamGetList> = {
    cols: [
      { title: "STT", field: "index", show: true, sort: false },
      { title: "Mã", field: "staff_code", show: true, sort: true },
      { title: "Tên nhân viên", field: "staff_name", show: true, sort: true },
    ],
    data: [],
    total: 0,
    lastId: 999999999999,
    valueSearch: "",
  };

  ngOnInit(): void {
    this.updateCurrentMonth();
    this.generateDynamicColumns();
    this.getList({});
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  private generateDynamicColumns(): void {
    const days = moment(this.viewDate).daysInMonth();
    this.daysInMonth = [];
    this.table.cols = [
      { title: "STT", field: "index", show: true, sort: false },
      { title: "Mã", field: "staff_code", show: true, sort: true },
      { title: "Tên nhân viên", field: "staff_name", show: true, sort: true },
    ];

    for (let i = 1; i <= days; i++) {
      const day = moment(this.viewDate).date(i).format("YYYYMMDD");
      this.daysInMonth.push(day);
      this.table.cols.push({
        title: ` ${moment(this.viewDate).date(i).format("DD/MM")}`,
        field: `day_${day}`,
        type: "worktime",
        show: true,
        sort: false,
      });
    }
  }

  private mapWorktimeStaffWithListToWorktimeStaff(
    data: IWorktimeStaffWithList[]
  ): IWorktimeStaff[] {
    const result: IWorktimeStaff[] = [];
    const staffMap: { [key: number]: IWorktimeStaff } = {};

    data.forEach((staff) => {
      const staffId = staff.id;

      if (!staffMap[staffId]) {
        staffMap[staffId] = {
          last_id: staff.last_id,
          id: staff.id,
          hrm_staff_id: staff.id,
          staff_code: staff.staff_code,
          staff_name: staff.staff_name,
          worktime_id: "",
          tb_calendar_work_shift_id: 0,
          shift_name: "",
          time_start: "",
          time_end: "",
          check_in_time: "",
          check_out_time: "",
          effective_date: "",
          time_start_mod: "",
          reason_start_mod: "",
          time_end_mod: "",
          reason_end_mod: "",
          confirmation_status: "",
        };
      }

      staff.worktime_list.forEach((worktime) => {
        // Chuyển currentMonth sang YYYYMM để so sánh
        const currentMonthFormatted = this.currentMonth.replace("-", ""); // 2025-09 -> 202509
        if (
          this.isShowingAll ||
          worktime.effective_date.startsWith(currentMonthFormatted)
        ) {
          const dayField = `day_${worktime.effective_date}`; // day_20250901

          const checkInTime =
            worktime.time_start || worktime.time_start_mod || null;
          const checkOutTime =
            worktime.time_end || worktime.time_end_mod || null;

          staffMap[staffId][dayField] = {
            check_in_time: checkInTime ? String(checkInTime) : "-",
            check_out_time: checkOutTime ? String(checkOutTime) : "-",
            // confirmation_status:
            //   worktime.is_accepted === "1" ? "Đã duyệt" : "Chờ duyệt",
          };
        }
      });
    });

    Object.values(staffMap).forEach((staff, index) => {
      staff.index = index + 1;
      result.push(staff);
    });

    this.noDataMessage = result.length === 0 ? "Chưa có dữ liệu" : "";
    return result;
  }

  getList = (sendParams: Partial<IParamGetList>) => {
    if (this.loading) {
      return;
    }
    this.loading = true;
    this.isLoading = true;

    const params = {
      lastId: Number(sendParams.lastId || this.globals.lastIdDefault),
      month: this.currentMonth,
      status:
        sendParams.status !== undefined ? String(sendParams.status) : "all",
    };

    Checkin_Service.get_list_staff_worktime$(params, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
          this.isLoading = false;
        })
      )
      .subscribe((res) => {
        console.log("API Data:", res.data);
        const mappedData = this.mapWorktimeStaffWithListToWorktimeStaff(
          res.data
        );
        this.table.data = [...mappedData];
        this.dataSource.data = this.table.data;
        this.table.total = mappedData.length;
        this.table.lastId = res.lastId;
      });
  };

  getDisplayMonthYear(): string {
    return moment(this.viewDate).format("[Tháng] - MM");
  }

  onPreviousMonth(): void {
    this.viewDate = moment(this.viewDate).subtract(1, "month").toDate();
    this.updateCurrentMonth();
    this.generateDynamicColumns();
    this.table.data = [];
    this.table.lastId = this.globals.lastIdDefault;
    this.getList({});
  }

  onNextMonth(): void {
    this.viewDate = moment(this.viewDate).add(1, "month").toDate();
    this.updateCurrentMonth();
    this.generateDynamicColumns();
    this.table.data = [];
    this.table.lastId = this.globals.lastIdDefault;
    this.getList({});
  }

  onToday(): void {
    this.viewDate = new Date();
    this.isShowingAll = false;
    this.updateCurrentMonth();
    this.generateDynamicColumns();
    this.table.data = [];
    this.table.lastId = this.globals.lastIdDefault;
    this.getList({});
  }

  // onToggleShowAll(): void {
  //   this.isShowingAll = true;
  //   this.currentMonth = "";
  //   this.table.data = [];
  //   this.table.lastId = this.globals.lastIdDefault;
  //   this.table.cols = [
  //     { title: "STT", field: "index", show: true, sort: false },
  //     { title: "Tên nhân viên", field: "staff_name", show: true, sort: true },
  //     {
  //       title: "Hành động",
  //       field: "action",
  //       type: "action",
  //       show: true,
  //       sort: false,
  //     },
  //   ];
  //   this.getList({});
  // }

  private updateCurrentMonth(): void {
    this.currentMonth = moment(this.viewDate).format("YYYYMM");
  }

  onProcess(item: Partial<IWorktimeStaff>) {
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
          this.table.data = [];
          this.table.lastId = this.globals.lastIdDefault;
          this.getList({});
        }
      });
  }

  extractTimeFromDatetime(dtStr: any): string {
    if (!dtStr || typeof dtStr !== "string" || dtStr === "-") {
      return "-";
    }

    if (dtStr.length !== 14) {
      return "-";
    }

    const momentDt = moment(dtStr, "YYYYMMDDHHmmss");
    if (momentDt.isValid()) {
      return momentDt.format("HH:mm");
    }
    return "-";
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
    if (col.code == "codeJPY" && !this.isCheckedJPY) return false;
    if (col.code == "codeVND" && !this.isCheckedVND) return false;
    if (col.code == "codeUSD" && !this.isCheckedUSD) return false;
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
