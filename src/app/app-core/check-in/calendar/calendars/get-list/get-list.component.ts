import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { CalendarView, CalendarDateFormatter } from "angular-calendar";
import { Subject, Subscription } from "rxjs";
import { DatePipe, WeekDay } from "@angular/common";
import * as moment from "moment";
import { finalize, take } from "rxjs/operators";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { Views_Component } from "../views/views.component";
import { Process_Component } from "../process/process.component";
import { Process_WorkShiftComponent } from "../process-work-shift/process-work-shift.component";
import {
  ICalendar,
  ICalendarWorkShift,
  IDayOffWeek,
} from "~/services/api/config";
import { Config_Calendar_Service } from "~/services/api/config/config-calendar/calendar.service";
import { global } from "@angular/compiler/src/util";
import { globals } from "~/common-globals";
import { DayofWeek_Service } from "~/services/api/config/config-calendar/day-of-week.service";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { CalendarWorkShift_Service } from "~/services/api/config/config-calendar/config_calendar_work_shift.service";

@Component({
  selector: "app-calendar",
  templateUrl: "./get-list.component.html",
  styleUrls: ["./get-list.component.scss"],
  providers: [{ provide: CalendarDateFormatter }, DatePipe],
})
export class CalendarsComponent implements OnInit, OnDestroy {
  public dataList: any = [];
  public sendParams: any = {};
  public loading = true;
  public flags = true;
  columnHeaders: WeekDay[];
  CalendarView = CalendarView;
  view: CalendarView = CalendarView.Month;
  viewDate: Date = new Date();
  today: Date = new Date();
  refresh: Subject<any> = new Subject();
  locale = "vi";
  readonly moment = moment;

  constructor(
    public globals: globals,
    public routeAct: ActivatedRoute,
    public datePipe: DatePipe,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  subs = new Subscription();
  ngOnInit() {
    this.call();
  }
  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
  call = () => {
    this.getList();
    //this.getlistWorkShift();
    this.getlistDayofWeek();
  };

  dateList: any = [];
  color = "";
  event = {
    data: <any>[],
    list: <any>[],
    item: <any>{},
  };
  calendar: ICalendar[] = [];
  dayOffWeeks: IDayOffWeek[] = [];
  workShift: ICalendarWorkShift[] = [];
  expandedDate: Date | null = null;

  toggleExpand(day: any) {
    if (
      this.expandedDate &&
      moment(this.expandedDate).isSame(day.date, "day")
    ) {
      this.expandedDate = null; // click lại thì đóng
    } else {
      this.expandedDate = day.date;
    }
  }
  formatDayWeek(value: number): string | null {
    if (!value) return null;
    switch (value) {
      case 1:
        return "Thứ 2";
      case 2:
        return "Thứ 3";
      case 3:
        return "Thứ 4";
      case 4:
        return "Thứ 5";
      case 5:
        return "Thứ 6";
      case 6:
        return "Thứ 7";
      case 7:
        return "Chủ nhật";
      default:
        return "";
    }
  }

  getDayOffByDate(date: Date): IDayOffWeek[] {
    const weekday = moment(date).isoWeekday(); // 1 = Thứ 2 ... 7 = CN
    const dayStr = moment(date).format("YYYYMMDD");
    const currentMonth = moment(this.viewDate).month(); // 0-11
    const currentYear = moment(this.viewDate).year();
    if (
      moment(date).month() !== currentMonth ||
      moment(date).year() !== currentYear
    ) {
      return []; // Không thuộc tháng hiện tại thì không show
    }
    const result = this.dayOffWeeks.filter((item) => {
      // check đúng thứ
      const isSameWeekday = item.day_of_week === weekday;

      // check trong khoảng start_date và end_date
      const inRange =
        (!item.start_date || dayStr >= item.start_date) &&
        (!item.end_date || dayStr <= item.end_date);

      return isSameWeekday && inRange;
    });
    //console.log('result', result)
    return result;
  }

  isSelectedEvent(event: any = []) {
    const date: string = moment(event.day.date).format("YYYYMMDD");
    if (!event.day.events || event.day.events.length == 0) {
      // if (!event.day.inMonth || !event.day.isFuture) {
      //   //this.alertActionService.warn("", "pleaseChoseDateOff");
      //   return;
      // }
      //this.onProcess({ disabled: true, date_off: date });
      this.onProcess(event.day.events);
      return;
    }
    // this.onProcessWorkShift(date)
    this.openViews(event.day.events);
  }

  /* =========================== GET LIST =========================== */
  //ngay nghi
  getList = (sendParams: any = {}) => {
    sendParams = {
      lastId: this.globals.lastIdDefault,
      keySearch: "",
      month: this.viewDate.getMonth() + 1,
      year: this.viewDate.getFullYear(),
    };
    console.log("sendParams:", sendParams);
    Config_Calendar_Service.get_list$(sendParams, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => (this.loading = false))
      )
      .subscribe((res) => {
        let data: ICalendar[] = res.data.filter((item) => item.hours_off > 0);
        let items = [];
        if (data.length > 0) {
          for (let i = 0; i < data.length; i++) {
            let item = {
              id: data[i].id,
              type: data[i].type,
              title: data[i].note,
              date_off: data[i].date_off,
              start: moment(data[i].date_off, "YYYYMMDD").toDate(),
              //height: (data[i].hours_off * 100) / 24,
              color: data[i].colors,
              //hidden: 1,
              list_work_id: data[i].list_work_shift_id,
              meta: data[i],
            };
            items.push(item);
          }
        }
        console.log("items:", items);
        console.log("data:", res.data);
        this.event.data = items;
        this.calendar = res.data;
      });
  };

  //danh sách nghỉ cố định
  getlistDayofWeek = (sendParams: any = {}) => {
    sendParams = {
      lastId: this.globals.lastIdDefault,
      keySearch: "",
      start_date: "",
      end_date: "",
    };
    console.log("sendParams:", sendParams);
    DayofWeek_Service.get_list$(sendParams, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => (this.loading = false))
      )
      .subscribe((res) => {
        // let data: ICalendar[] = res.data
        // let items = []
        // if (data.length > 0) {
        //     for (let i = 0; i < data.length; i++) {
        //         let item = {
        //             id: data[i].id,
        //             type: data[i].type,
        //             title: data[i].note,
        //             date_off: data[i].date_off,
        //             start: moment(data[i].date_off, 'YYYYMMDD').toDate(),
        //             height: (data[i].hours_off * 100) / 24,
        //             color: data[i].colors,
        //             hidden: 1,
        //             list_work_id: data[i].list_work_shift_id,
        //         }
        //         items.push(item)
        //     }
        // }
        // console.log("items:",items);
        // console.log("data:",res.data);
        this.dayOffWeeks = res.data.filter((item) => item.hours_off > 0);
      });
  };

  //danh sách tăng ca
  // getlistWorkShift = (sendParams: any = {}) => {
  //   sendParams = {
  //     lastId: this.globals.lastIdDefault,
  //     keySearch: "",
  //     start_date: moment(this.viewDate).startOf("month").format("YYYYMMDD"),
  //     end_date: moment(this.viewDate).endOf("month").format("YYYYMMDD"),
  //     status: "1",
  //   };
  //   console.log("sendParams:", sendParams);
  //   CalendarWorkShift_Service.get_list$(sendParams, this.alertActionService)
  //     .pipe(
  //       take(1),
  //       finalize(() => (this.loading = false))
  //     )
  //     .subscribe((res) => {
  //       let data: ICalendarWorkShift[] = res.data;
  //       let items = [];
  //       if (data.length > 0) {
  //         for (let i = 0; i < data.length; i++) {
  //           let item = {
  //             id: data[i].id,
  //             type: data[i].status,
  //             title: data[i].name_worktime_type,
  //             // date_off: data[i].,
  //             start: moment(data[i].date_work, "YYYYMMDD").toDate(),
  //             //height: (data[i].hours_off * 100) / 24,
  //             //color: data[i].,
  //             hidden: 1,
  //             //list_work_id: data[i].list_work_shift_id,
  //             meta: data[i],
  //           };
  //           items.push(item);
  //           console.log("items calendar work shift", items)
  //         }
  //       }
  //       //this.event.data = items
  //       //console.log(this.event.data)
  //     });
  // };
  /* =========================== UPDATE AND INSERT =========================== */
  onProcess(item: any = {}) {
    const dialogRef = this.dialog.open(Process_Component, {
      width: "450px",
      disableClose: true,
      data: item,
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result) => {
        if (result == true) {
          this.call();
        }
      });
  }
  //
  openViews(item: any[] = []) {
    console.log("item view", item);
    // const dialogRef = this.dialog.open(Views_Component, {
    //   width: "350px",
    //   disableClose: true,
    //   data: { item: item },
    // });
    // dialogRef
    //   .afterClosed()
    //   .pipe(take(1))
    //   .subscribe((result) => {
    //     if (result == true) {
    //       this.getList();
    //     }
    //   });
  }
  onDeleteCalendar(item: any) {
    console.log("item calendar", item);
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDeleteThisDayOff",
        action: "delete",
        params: {
          titleMessage: "",
          name: moment(item.date_off).format("DD/MM/YYYY"),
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
        Config_Calendar_Service.delete$(
          { id: item.id },
          this.alertActionService
        )
          .pipe(
            take(1),
            finalize(() => {})
          )
          .subscribe(() => {
            this.call();
          });
      })
    );
  }
  onDelete(item: any) {
    console.log("item onDelete", item);
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDeleTeDayWeekOff",
        action: "delete",
        params: {
          titleMessage: "",
          name: this.formatDayWeek(item.day_of_week),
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
        DayofWeek_Service.delete$({ id: item.id }, this.alertActionService)
          .pipe(
            take(1),
            finalize(() => {})
          )
          .subscribe(() => {
            this.call();
          });
      })
    );
  }
  /* =========================== UPDATE AND INSERT =========================== */
  onProcessWorkShift(item: any, date?: any) {
    console.log("date", moment(date).format("YYYYMMDD"));
    console.log("item", item);
    const day = moment(date).format("YYYYMMDD");
    const dialogRef = this.dialog.open(Process_WorkShiftComponent, {
      width: "500px",
      disableClose: true,
      data: { items: item, date: day },
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result) => {
        if (result == true) {
          this.getList();
        }
      });
  }

  onProcessTime(date: string) {
    console.log(date);
  }
}
