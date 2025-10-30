import { Component } from "@angular/core";
import { finalize, map, take } from "rxjs/operators";
import { IParamGetList } from "~/services/api";
import { IWorkTime, IWorkTimeType } from "~/services/api/config";
import { Config_WorkTime_TypeService } from "~/services/api/config/config_worktime_type.service";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { globals } from "~/common-globals";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert";
import { forkJoin, Subscription } from "rxjs";
import { Table } from "~/utils/models/table.interface";
import { DateUtils } from "~/utils";
import { Config_Break_Time_Service } from "~/services/api/config/config-calendar/config_break_time.service";
import { ConfigWorkTime_Type_Process } from "../process/process.component";
import { Config_BreakTime_Process } from "../process-break-time/process-break-time.component";

@Component({
  selector: "app-get-list-worktime",
  templateUrl: "./get-list.component.html",
  styleUrls: ["./get-list.component.scss"],
})
export class ConfigWork_Time_GetList {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  dataBreakTime: IWorkTime[];
  mergedData: any[] = [];
  lastIdDefault = 0;
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams: any = {};
  normalShifts: any[] = [];
  specialShifts: any[] = [];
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
        this.table.data = res.data.sort((a,b) => a.salary_coefficient - b.salary_coefficient ) ?? [];
        this.table.total = res.rowTotal ?? 0;
        this.table.lastId = res.lastId;
        this.normalShifts = this.table.data.filter(
          (r) => r.salary_coefficient === 1
        );
        this.specialShifts = this.table.data.filter(
          (r) => r.salary_coefficient !== 1
        );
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
        this.mergeData();
      });
  };
  mergeData() {
    // Gộp giờ nghỉ (breaks) vào từng ca làm việc (worktime)
    this.mergedData = this.table.data.map((worktime) => {
      const breaksOfType = this.dataBreakTime.filter(
        (b) => b.work_time_type_id === worktime.id
      );

      return {
        ...worktime,
        breaks: breaksOfType, // thêm mảng giờ nghỉ vào từng ca
      };
    });

    console.log(" Merged data:", this.mergedData);
  }
  fullDayHours = [
  "00:00", "03:00" ,"06:00","09:00", "12:00",
  "15:00", "18:00", "21:00", "23:59"
];

// Chuyển HHmmss → HH:mm
formatHour(t: string): string {
  if (!t) return "--:--";
  return `${t.slice(0, 2)}:${t.slice(2, 4)}`;
}

// Chuyển HHmmss → phút trong ngày
timeToMinutes(t: string): number {
  if (!t) return 0;
  const h = +t.slice(0, 2);
  const m = +t.slice(2, 4);
  return h * 60 + m;
}

// Xử lý ca làm việc và nghỉ giữa ca
getTimelineBlocks(item: any) {
  if (!item || !item.start_time || !item.end_time) return [];

  const startMin = this.timeToMinutes(item.start_time);
  const endMin = this.timeToMinutes(item.end_time);
  const isOvernight = endMin <= startMin;
  const adjustedEnd = isOvernight ? endMin + 1440 : endMin;

  // chuẩn hoá danh sách breaks
  const breaks = (item.breaks || [])
    .map((b) => {
      let s = this.timeToMinutes(b.start_time);
      let e = this.timeToMinutes(b.end_time);
      if (isOvernight && e < startMin) {
        // break sau nửa đêm
        s += 1440;
        e += 1440;
      }
      return { start: s, end: e, breakId:  b.id };
    })
    .sort((a, b) => a.start - b.start);

  const blocks: any[] = [];
  let currentStart = startMin;

  for (const brk of breaks) {
    // Working trước break
    if (brk.start > currentStart) {
      blocks.push({ type: 'working', start: currentStart, end: brk.start });
    }
    // Break
    blocks.push({ type: 'break', start: brk.start, end: brk.end, break:brk.breakId });
    currentStart = brk.end;
  }

  // Working sau cùng
  if (currentStart < adjustedEnd) {
    blocks.push({ type: 'working', start: currentStart, end: adjustedEnd });
  }

  // ✨ CHIA LẠI NẾU QUA ĐÊM: tách ra phần trước & sau 00:00
  const finalBlocks: any[] = [];
  for (const b of blocks) {
    if (b.end <= 1440) {
      // thuộc ngày đầu
      finalBlocks.push(b);
    } else if (b.start < 1440 && b.end > 1440) {
      // block giao nhau 00:00
      // finalBlocks.push({ type: b.type, start: b.start, end: 1440 , ...b,});
      // finalBlocks.push({ type: b.type, start: 0, end: b.end - 1440 , ...b, });
       finalBlocks.push({ ...b, end: 1440 });
      finalBlocks.push({ ...b, start: 0, end: b.end - 1440 });
    } else {
      // thuộc sau 00:00 (giờ hôm sau)
      finalBlocks.push({ ...b, start: b.start - 1440, end: b.end - 1440 });

    }
  }
  // console.log('blocks', blocks)
  // console.log('finalBlocks', finalBlocks)
  return finalBlocks;
}
// Tính % chiều rộng block
getWidth(start: number | string, end: number | string): number {
  const totalMin = 1440; // 24h
  const s = typeof start === "string" ? this.timeToMinutes(start) : start;
  const e = typeof end === "string" ? this.timeToMinutes(end) : end;
  return ((e - s) / totalMin) * 100;
}

// Tính % vị trí bắt đầu block
getLeft(start: number | string): number {
  const totalMin = 1440;
  const s = typeof start === "string" ? this.timeToMinutes(start) : start;
  return (s / totalMin) * 100;
}
  // //=========================== PROCESS ===========================
  onProcess(item: Partial<IWorkTimeType>) {
    const dialogRef = this.dialog.open(ConfigWorkTime_Type_Process, {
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
    //console.log(item)
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDelete",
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
  onDelete(item: any) {
    console.log('item',item)
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "",
          name: item,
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
          { id: item },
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
    console.log("id", id)
    console.log("item", item)
    const dialogRef = this.dialog.open(Config_BreakTime_Process, {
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
