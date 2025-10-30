import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subject, Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";
import { ICalendarWorkShift } from "~/services/api/config";
import { CalendarWorkShift_Service } from "~/services/api/config/config-calendar/config_calendar_work_shift.service";
import { StatusAbsent } from "~/utils";
import { Table } from "~/utils/models/table.interface";
import { ProcessHrmWorkShift } from "../process/process.component";
import { DatePipe, WeekDay } from "@angular/common";
import { CalendarDateFormatter, CalendarView } from "angular-calendar";
import * as moment from "moment";

@Component({
  
  selector: "app-get-list-me",
  templateUrl: "./get-list.component.html",
  styleUrls: ["./get-list.component.scss"],
  providers: [{ provide: CalendarDateFormatter }, DatePipe],
})
export class GetListHrmWorkShift {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    public datePipe: DatePipe,
    private alertActionService: AlertActionService
  ) {}
  columnHeaders: WeekDay[];
  CalendarView = CalendarView;
  view: CalendarView = CalendarView.Month;
  viewDate: Date = new Date();
  today: Date = new Date();
  refresh: Subject<any> = new Subject();
  locale = "vi";
  readonly moment = moment;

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
      {
        title: "status",
        field: "status_name",
        type: "status",
        status_key: "status",
        status_color: StatusAbsent,
        show: true,
        sort: true,
      },
      { title: "note", field: "note", show: true, sort: true },
    ],
    data: [],
    total: 0,
    lastId: 9999999999,
    valueSearch: "",
  };

  ngOnInit(): void {
    this.getList({});
  }
  call() {}
  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
  dateList: any = [];
  color = "";
  event = {
    data: <any>[],
    list: <any>[],
    item: <any>{},
  };
  isSelectedEvent(event: any = []) {
    const date: string = moment(event.day.date).format("YYYYMMDD");
    if (!event.day.events || event.day.events.length == 0) {
      if (!event.day.inMonth || !event.day.isFuture) {
        this.alertActionService.warn("", "pleaseDateHigher");
        return;
      }
      this.onProcess({ disabled: true, date_off: date });
      return;
    }
    // this.onProcessWorkShift(date)
    //this.openViews(event.day.events)
    this.onProcess(event.day.events);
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
    CalendarWorkShift_Service.get_list_me$(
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
        // this.table.data = res.data ?? [];
        // this.table.total = res.rowTotal ?? 0;
        // this.table.lastId = res.lastId;
        let data: ICalendarWorkShift[] = res.data;
        let items = [];
        let lists = [];
        if (data.length > 0) {
          for (let i = 0; i < data.length; i++) {
            let item = {
              id: data[i].id,
              type: data[i].status,
              title: data[i].name_worktime_type,
              date_off: data[i].date_work,
              start: moment(data[i].date_work, "YYYYMMDD").toDate(),
              height: (50 + 100) / 24,
              color: "",
              hidden: 1,
              meta:data[i]
              //ist_work_id: data[i].list_work_shift_id,
            };
            items.push(item);
          }
          for (let i = 0; i < data.length; i++) {
            let item = {
              id: data[i].id,
              type: data[i].status,
              title: data[i].name_worktime_type,
              start: moment(
                data[i].date_work + data[i].start_time,
                "YYYYMMDDHHmm"
              ).toDate(),
              end: moment(
                data[i].date_work + data[i].end_time,
                "YYYYMMDDHHmm"
              ).toDate(),
            };
            lists.push(item);
          }
        }
        console.log("items:", items);
        console.log("data:", res.data);
        this.event.data = items;
        this.event.list = lists;
      });
  };
  onProcess(item: any = {}) {
    console.log(item);
    const dialogRef = this.dialog.open(ProcessHrmWorkShift, {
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
}
