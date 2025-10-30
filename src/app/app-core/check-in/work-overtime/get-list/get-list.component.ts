import { Component } from "@angular/core";
import { FormControl } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import * as moment from "moment";
import { Subject, Subscription } from "rxjs";
import {
  debounceTime,
  distinctUntilChanged,
  finalize,
  take,
} from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IParamGetList } from "~/services/api";
import { ICalendarWorkShift, IWorkTimeType } from "~/services/api/config";
import { CalendarWorkShift_Service } from "~/services/api/config/config-calendar/config_calendar_work_shift.service";
import { Config_WorkTime_TypeService } from "~/services/api/config/config_worktime_type.service";
import { DateUtils } from "~/utils";
import { Table } from "~/utils/models/table.interface";
import { ProcessOverTimeComponent } from "../process/process.component";

@Component({
  selector: "app-get-list-over-time",
  templateUrl: "./get-list.component.html",
})
export class GetListOverTimeComponent {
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
  dataList: IWorkTimeType[] = [];
  dataMap: any[] = [];
  date_start = new FormControl(moment().format("YYYYMMDD"));
  date_end = new FormControl(moment().format("YYYYMMDD"));
  work_time_type_id = new FormControl(0);
  table: Table<any, any> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "fullName", field: "staff_name", show: true, sort: true },
      // {
      //   title: "date_work",
      //   field: "date_work",
      //   type: "date",
      //   show: true,
      //   sort: true,
      // },
      // {
      //   title: "shiftName",
      //   field: "name_worktime",
      //   show: true,
      //   sort: true,
      // },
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
      { title: "createdBy", field:"create_user_name", show:true,sort:true},
      { title: "createDate", field:"create_date",type:'date' ,show:true,sort:true},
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
    this.getListOverTime();
    this.subs.add(
      this.searchSubject
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe((value) => {
          this.getList({ keySearch: value });
        })
    );

    this.subs.add(
      this.date_start.valueChanges
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe((value) => {
          this.getList({ start_date: value });
        })
    );

    // Lắng nghe thay đổi end_date
    this.subs.add(
      this.date_end.valueChanges
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe((value) => {
          this.getList({ end_date: value });
        })
    );
    this.subs.add(
      this.work_time_type_id.valueChanges
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe((value) => this.getList({})) /// them worktime-type vao getlist
    );
  }
  formatTime(time: string): string {
      if (!time) return "--:--:--";
      return DateUtils.formatDate({
        date: time,
        formatIn: "HHmmss",
        formatOut: "HH:mm",
      });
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
      lastId: sendParams.lastId|| this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: "",
      end_date:  "",
      work_time_type_id: this.work_time_type_id.value,
      date_work: this.date_start.value
    };
    // const params = {
    //   lastId: sendParams.lastId|| this.globals.lastIdDefault,
    //   keySearch: sendParams.keySearch ?? "",
    //   start_date: "",
    //   end_date:  "",
    //   work_time_type_id: this.work_time_type_id.value,
    //   date_work: this.date_start.value

    // }
  
    console.log("param", this.table.params)
    // CalendarWorkShift_Service.get_list$(
    //   this.table.params,
    //   this.alertActionService
    // )
    //   .pipe(
    //     take(1),
    //     finalize(() => {
    //       this.loading = false;
    //     })
    //   )
    //   .subscribe((res) => {
    //     this.table.data = res.data ?? [];
    //     this.table.total = res.rowTotal;
    //     this.table.lastId = res.lastId;
    //   });

    CalendarWorkShift_Service.get_list_staff_by_worktime_type$(this.table.params,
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
        this.table.total = res.rowTotal;
        this.table.lastId = res.lastId;
      });
  };
  getListOverTime() {
    Config_WorkTime_TypeService.get_list$({
      lastId: this.globals.lastIdDefault,
      keySearch: "",
    })
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.dataList = res.data
          .filter((value) => value.salary_coefficient !== 1)
          .sort((a, b) => a.salary_coefficient - b.salary_coefficient);
        if (this.dataList.length > 0) {
          this.work_time_type_id.setValue(this.dataList[0].id);
        }
        this.dataMap = this.dataList.map((item) => ({
          name: `${item.nameWorkTimeType}`,
          value: item.id,
        }));

       
      });
  };
  //=========================== PROCESS ===========================
  onProcess(item: Partial<ICalendarWorkShift>) {
    // const dialogRef = this.dialog.open(ConfigCalendarWorkShiftProcess, {
    //   width: "450px",
    //   disableClose: true,
    //   data: item,
    // });
    // dialogRef
    //   .afterClosed()
    //   .pipe(take(1))
    //   .subscribe((result: any) => {
    //     if (result == true) {
    //       this.getList({});
    //     }
    //   });
  }
  onChangeStaff(item: ICalendarWorkShift) {
    console.log(item)
    const dialogRef = this.dialog.open(ProcessOverTimeComponent, {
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
    // const dialogRef = this.dialog.open(ChangeStaffComponent, {
    //   width: "450px",
    //   disableClose: true,
    //   data: item,
    // });
    // dialogRef
    //   .afterClosed()
    //   .pipe(take(1))
    //   .subscribe((result: any) => {
    //     if (result == true) {
    //       this.getList({});
    //     }
    //   });
  }
  keyUpEventFilter(event: KeyboardEvent) {
    const target = event.target as HTMLInputElement;
    const value = target.value.trim();
    this.table.valueSearch = value; // lưu lại để binding ra input
    this.getList({ keySearch: value }); // gọi lại API
  }
}
