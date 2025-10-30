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
  IWorktimeItem,
} from "~/services/api/checkin/worktime-staff.interface";
import { Checkin_Service } from "~/services/api/checkin/worktime-staff.service";
import { Table } from "~/utils/models/table.interface";
import { ProcessComponent } from "../process/process.component";
import { FormControl } from "@angular/forms";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { environment } from "src/environments/environment";
import { TranslateService } from "@ngx-translate/core";
import { ExcelService } from "~/services/export/export-excel.service";
import { DateUtils, ViewMode } from "~/utils";

@Component({
  selector: "app-checkin-daily",
  templateUrl: "./get-list.html",
})
export class WorktimeStaffComponent implements OnInit {
  // showDatePicker: any;
  // view: string = "month";
  // isLoading = false;
  dateFilter: any;
  moment = moment;
  isShowingAll: boolean = false;
  currentMonth: string = "";
  daysInMonth: string[] = [];
  noDataMessage: string = "";
  // showFilter: boolean = false;
  // isShowSetupCol = false;

  viewMode: "month" | "day" = "month";
  viewDate: Date = new Date();
  selectedDay: Date | null = null;
  staffSearch: string = "";
  // label: any;
  // type: any;

  @Input() excelCols: any;
  @Input() titleList = "";
  @Input() hinNameExcel = "";
  @Input() isShowHiddenTypeCurrency = false;

  private originalWorktimeData: { [key: string]: IWorktimeStaffWithList[] } =
    {};

  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService,
    private _translate: TranslateService,
    private ExcelService: ExcelService
  ) {}

  public dataList = ViewMode;
  loading = false;
  subs = new Subscription();
  // sendParams = {};
  dataSource = new MatTableDataSource<IWorktimeStaff>();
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

    this.subs.add(
      this.dayControl.valueChanges.subscribe((dateValue) => {
        console.log("dayControl value changed:", dateValue);
        if (this.viewMode === "day" && dateValue === null && this.selectedDay) {
          this.onDaySelected(null);
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  private generateDynamicColumns(): void {
    this.table.cols = [
      { title: "STT", field: "index", show: true, sort: false },
      { title: "Mã", field: "staff_code", show: true, sort: true },
      { title: "Tên nhân viên", field: "staff_name", show: true, sort: true },
    ];

    if (this.viewMode === "month") {
      const days = moment(this.viewDate).daysInMonth();
      this.daysInMonth = [];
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
    } else if (this.viewMode === "day" && this.selectedDay) {
      const day = moment(this.selectedDay).format("YYYYMMDD");
      this.daysInMonth = [day];
      this.table.cols.push({
        title: `${moment(this.selectedDay).format("DD/MM")}`,
        field: `day_${day}`,
        type: "worktime",
        show: true,
        sort: false,
      });
    } else if (this.viewMode === "day" && !this.selectedDay) {
      this.daysInMonth = [];
    }
    if (this.viewMode === "month")
      this.table.cols.push({
        title: "Thao tác",
        field: "action",
        type: "action",
        show: true,
        sort: true,
      });
  }

  private getDisplayTime(modified?: string, original?: string): string {
    if (modified && modified.trim() !== "" && modified !== "0") {
      return String(modified);
    }
    if (original && original.trim() !== "" && original !== "0") {
      return String(original);
    }
    return "-";
  }

  private mapWorktimeStaffWithListToWorktimeStaff(
    data: IWorktimeStaffWithList[]
  ): IWorktimeStaff[] {
    const result: IWorktimeStaff[] = [];
    const staffMap: { [key: number]: IWorktimeStaff } = {};

    this.originalWorktimeData[this.currentMonth] = data;

    data.forEach((staff) => {
      const staffId = staff.id;

      if (!staffMap[staffId]) {
        staffMap[staffId] = {
          last_id: staff.last_id,
          id: staff.id,
          hrm_staff_id: staff.id,
          staff_code: staff.staff_code,
          staff_name: staff.staff_name,
          worktime_id: staff.worktime_list,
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
          total_days_worked: 0,
        };
      }

      staff.worktime_list.forEach((worktime) => {
        const currentMonthFormatted = this.currentMonth.replace("-", "");
        const effectiveDateFormatted = worktime.effective_date.substring(0, 8);
        if (
          this.isShowingAll ||
          effectiveDateFormatted.startsWith(currentMonthFormatted)
        ) {
          const dayField = `day_${effectiveDateFormatted}`;
          const checkInTime = this.getDisplayTime(
            worktime.time_start_mod,
            worktime.time_start
          );
          const checkOutTime = this.getDisplayTime(
            worktime.time_end_mod,
            worktime.time_end
          );

          staffMap[staffId][dayField] = {
            check_in_time: checkInTime ? String(checkInTime) : "-",
            check_out_time: checkOutTime ? String(checkOutTime) : "-",
            // confirmation_status:
            //   worktime.is_accepted === "1" && checkInTime && checkOutTime
            //     ? "Đã duyệt"
            //     : worktime.is_accepted === "0" && checkInTime && checkOutTime
            //     ? "Chờ duyệt"
            //     : "",
          };
        }
      });
    });

    let filteredStaff = Object.values(staffMap).filter(
      (staff) =>
        !this.staffSearch ||
        staff.staff_name
          .toLowerCase()
          .includes(this.staffSearch.toLowerCase()) ||
        staff.staff_code.toLowerCase().includes(this.staffSearch.toLowerCase())
    );

    if (this.viewMode === "day" && this.selectedDay) {
      const dayField = `day_${moment(this.selectedDay).format("YYYYMMDD")}`;
      filteredStaff = filteredStaff.filter((staff) => {
        const dayData = staff[dayField];
        return dayData;
      });
    }

    filteredStaff.forEach((staff, index) => {
      staff.index = index + 1;
      result.push(staff);
    });

    this.noDataMessage = result.length === 0 ? "Chưa có dữ liệu" : "";
    return result;
  }

  onEditWorktime(staff: any, dayField: string): void {
    const effectiveDate = dayField.replace("day_", "");
    const dayData = staff[dayField];

    // Kiểm tra tháng hiện tại
    const currentMonth = moment().format("YYYYMM");
    const effectiveMonth = effectiveDate.substring(0, 6);
    if (effectiveMonth !== currentMonth) {
      this.alertActionService.error("Chỉ có thể chỉnh sửa dữ liệu của tháng hiện tại.");
      return;
    }

    const originalStaffData = this.originalWorktimeData[
      this.currentMonth
    ]?.find((s) => s.id === staff.id);

    let originalWorktimeItem: IWorktimeItem | null = null;
    if (originalStaffData) {
      originalWorktimeItem =
        originalStaffData.worktime_list.find(
          (w) => w.effective_date.substring(0, 8) === effectiveDate
        ) || null;
    }

    const isEditMode = !!originalWorktimeItem;

    const editData: Partial<
      IWorktimeStaff & { worktime_id?: number; worktime_list?: IWorktimeItem[] }
    > = {
      id: originalWorktimeItem?.worktime_id || null,
      worktime_id: originalWorktimeItem?.worktime_id || null,
      hrm_staff_id: staff.id,
      staff_name: staff.staff_name,
      staff_code: staff.staff_code,
      effective_date: effectiveDate,
      work_date: effectiveDate,
      tb_calendar_work_shift_id:
        originalWorktimeItem?.tb_calendar_work_shift_id || 0,
      shift_name: originalWorktimeItem?.name_work_shift || "",
      time_start: originalWorktimeItem?.time_start || "",
      time_end: originalWorktimeItem?.time_end || "",
      check_in_time: originalWorktimeItem?.time_start || "",
      check_out_time: originalWorktimeItem?.time_end || "",
      time_start_mod: originalWorktimeItem?.time_start_mod || "",
      time_end_mod: originalWorktimeItem?.time_end_mod || "",
      reason_start_mod: originalWorktimeItem?.reason_start_mod || "",
      reason_end_mod: originalWorktimeItem?.reason_end_mod || "",
      confirmation_status: originalWorktimeItem?.is_accepted || "",
      note: originalWorktimeItem?.note || "",
      displayDate: moment(effectiveDate, "YYYYMMDD").format("DD/MM/YYYY"),
      selectedDate: moment(effectiveDate, "YYYYMMDD").format("DD/MM/YYYY"),
      isEditMode: isEditMode,
      editDayField: dayField,
      clickType:
        dayData?.check_in_time === "-" || !dayData?.check_in_time
          ? "timeIn"
          : "timeOut",
      worktime_list: originalStaffData?.worktime_list || [],
    };
    console.log("editdata", editData);
    const dialogRef = this.dialog.open(ProcessComponent, {
      width: "550px",
      disableClose: true,
      data: editData,
    });

    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result: any) => {
        if (result === true) {
          this.table.data = [];
          this.table.lastId = this.globals.lastIdDefault;
          this.getList({});
        }
      });
  }

  getList = (sendParams: Partial<IParamGetList>) => {
    if (this.loading) {
      return;
    }
    this.loading = true;
    // this.isLoading = true;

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
          // this.isLoading = false;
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

  viewModeControl = new FormControl("month");

  changeViewMode(mode: "month" | "day") {
    this.viewMode = mode;

    if (mode === "day") {
      const today = new Date();
      this.selectedDay = today;
      this.viewDate = today;
      this.dayControl.setValue(today);
    } else if (mode === "month") {
      this.viewDate = new Date();
      this.selectedDay = null;
      this.dayControl.setValue(null);
      this.getList({});
    }

    this.updateCurrentMonth();
    this.generateDynamicColumns();
    this.table.data = [];
    this.table.lastId = this.globals.lastIdDefault;

    if (mode === "day") {
      this.getList({});
    }
  }

  dayControl = new FormControl(null);

  onDaySelected(selectedDate?: Date) {
    if (selectedDate) {
      this.selectedDay = selectedDate;
      this.viewDate = selectedDate;
      this.dayControl.setValue(selectedDate);
    } else {
      this.selectedDay = null;
      this.viewDate = new Date();
      this.dayControl.setValue(null);
    }

    this.updateCurrentMonth();
    this.generateDynamicColumns();
    this.table.data = [];
    this.table.lastId = this.globals.lastIdDefault;
    this.getList({});
  }

  onStaffSearch() {
    this.table.data = [];
    this.table.lastId = this.globals.lastIdDefault;
    this.getList({});
  }

  getDisplayMonthYear(): string {
    return moment(this.viewDate).format("[Tháng] - MM ");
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

  private updateCurrentMonth(): void {
    this.currentMonth = moment(this.viewDate).format("YYYYMM");
  }

  onProcess(item: Partial<IWorktimeStaff>) {
    const dialogRef = this.dialog.open(ProcessComponent, {
      width: "550px",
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
  checkIsAccept(item: any): string {
    if (!Array.isArray(item?.worktime_id) || item.worktime_id.length === 0) {
      return "1";
    }

    const values = item.worktime_id.map((res: any) => res?.is_accepted);

    const has0 = values.includes("0");
    const has1 = values.includes("1");
    const hasNull = values.every((value) => value == null || value === ""); // toàn bộ null hoặc rỗng

    // nếu toàn bộ null thì trả về '1'
    if (hasNull && !has0 && !has1) return "1";

    // nếu có cả 3 thì trả về '0'
    if (has0 && has1) return "0";
    if (has0 && hasNull) return "0";
    if (has0) return "0";

    // nếu toàn bộ 1 hoặc có 1 + null thì trả về '1'
    if (has1) return "1";

    return "0";
  }
  onOpenPopupConfirm(item: any): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertApproveCheckin",
        action: "confirm",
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
        let listId: number[] = [];
        // item.worktime_list.map((item) => listId.push(item.worktime_id)
        // )
        if (Array.isArray(item?.worktime_id)) {
          item.worktime_id.forEach((wk) => {
            if (wk?.worktime_id != null) {
              // khác null & undefined
              if (!listId.includes(+wk.worktime_id)) {
                listId.push(+wk.worktime_id);
              }
            }
          });
        }
        console.log("item button ", item);
        console.log("list_id", listId);

        Checkin_Service.accept_worktime$(
          { id: listId },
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
