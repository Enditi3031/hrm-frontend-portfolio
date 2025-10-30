import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subject, Subscription } from "rxjs";
import {
  debounceTime,
  distinctUntilChanged,
  finalize,
  take,
} from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";
import { ICalendarWorkShift } from "~/services/api/config";
import { CalendarWorkShift_Service } from "~/services/api/config/config-calendar/config_calendar_work_shift.service";
import { Table } from "~/utils/models/table.interface";
import { ConfigCalendarWorkShiftProcess } from "../process/process.component";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { StatusAbsent } from "~/utils";
import { ChangeStaffComponent } from "../change-staff/change-staff.component";

@Component({
  selector: "app-config-get-list-calendar-work-shift",
  templateUrl: "./get-list.component.html",
})
export class ConfigCalendarWorkShiftGetList {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  private searchSubject = new Subject<string>();
  lastIdDefault = 0;
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams: any = {};
  table: Table<ICalendarWorkShift, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "fullName", field: "staff_name", show: true, sort: true },
      {
        title: "date_work",
        field: "date_work",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "shiftName",
        field: "name_worktime_type",
        show: true,
        sort: true,
      },
      {
        title: "startTime",
        field: "start_time",
        type: "time",
        show: true,
        sort: true,
      },
      {
        title: "endTime",
        field: "end_time",
        type: "time",
        show: true,
        sort: true,
      },
      // {
      //   title: "status",
      //   field: "status_name",
      //   type: "status",
      //   status_key: "status",
      //   status_color: StatusAbsent,
      //   show: true,
      //   sort: true,
      // },
      { title: "note", field: "note", show: true, sort: true },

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
    this.subs.add(
      this.searchSubject
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe((value) => {
          this.getList({ keySearch: value });
        })
    );
  }

  onSearch(event: KeyboardEvent) {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value.trim());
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
      status: sendParams.status ?? "all",
    };
    CalendarWorkShift_Service.get_list$(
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
  //=========================== PROCESS ===========================
  onProcess(item: Partial<ICalendarWorkShift>) {
    const dialogRef = this.dialog.open(ConfigCalendarWorkShiftProcess, {
      width: "450px",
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
  onChangeStaff(item: ICalendarWorkShift) {
    const dialogRef = this.dialog.open(ConfigCalendarWorkShiftProcess, {
      width: "450px",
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
  onReject(item: ICalendarWorkShift) {
    this.subs.add(
      CalendarWorkShift_Service.change_status$(
        { id: item.id, status: "2" },
        this.alertActionService
      )
        .pipe(
          take(1),
          finalize(() => {})
        )
        .subscribe(() => {
          this.getList({});
        })
    );
  }
  onAgree(item: ICalendarWorkShift) {
    this.subs.add(
      CalendarWorkShift_Service.change_status$(
        { id: item.id, status: "1" },
        this.alertActionService
      )
        .pipe(
          take(1),
          finalize(() => {})
        )
        .subscribe(() => {
          this.getList({});
        })
    );
  }
  onOpenPopupConfirmDelete(item: ICalendarWorkShift): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "",
          name:
            item.staff_name +
            "-" +
            item.name_worktime_type +
            "-" +
            item.date_work,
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
        CalendarWorkShift_Service.delete$(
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
  onProcessChangeStaff(item: ICalendarWorkShift) {
    const dialogRef = this.dialog.open(ChangeStaffComponent, {
      width: "450px",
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
  keyUpEventFilter(event: KeyboardEvent) {
    const target = event.target as HTMLInputElement;
    const value = target.value.trim();
    this.table.valueSearch = value; // lưu lại để binding ra input
    this.getList({ keySearch: value }); // gọi lại API
  }
}
