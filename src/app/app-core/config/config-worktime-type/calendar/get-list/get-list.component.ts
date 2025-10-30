import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import {
    CalendarView,
    CalendarDateFormatter,
} from "angular-calendar";
import { Subject } from "rxjs";
import { DatePipe, WeekDay } from "@angular/common";
import * as moment from "moment";
import { finalize, take } from "rxjs/operators";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ViewsComponent } from "../views/views.component";
import { ProcessComponent } from "../process/process.component";
import { ProcessWorkShiftComponent } from "../process-work-shift/process-work-shift.component";
import { ICalendar } from "~/services/api/config";
import { Config_Calendar_Service } from "~/services/api/config/config-calendar/calendar.service";
import { global } from "@angular/compiler/src/util";
import { globals } from "~/common-globals";

@Component({
    selector: "app-calendar",
    templateUrl: "./get-list.component.html",
    styleUrls: ["./get-list.component.scss"],
    providers: [
        { provide: CalendarDateFormatter }, DatePipe,
    ],
})
export class CalendarComponent implements OnInit, OnDestroy {
    public dataList: any = []
    public sendParams: any = {}
    public loading = true;
    public flags = true;
    columnHeaders: WeekDay[];
    CalendarView = CalendarView;
    view: CalendarView = CalendarView.Month;
    viewDate: Date = new Date();
    today: Date = new Date();
    refresh: Subject<any> = new Subject();
    locale = "vi";
    readonly moment = moment

    constructor(
        public globals: globals,
        public routeAct: ActivatedRoute,
        public datePipe: DatePipe,
        public dialog: MatDialog,
        private alertActionService: AlertActionService
    ) { }
    
    ngOnInit() {
        
        
        this.call()
    }
    call = () => {
        this.getList()
    }
    ngOnDestroy() { }
    dateList: any = []
    color = ''
    event = {
        data: <any>[],
        list: <any>[],
        item: <any>{},
    };
    isSelectedEvent(event: any = []) {
        const date: string = moment(event.day.date).format('YYYYMMDD');
        if (!event.day.events || event.day.events.length == 0) {
            if (!event.day.inMonth || !event.day.isFuture) {
                this.alertActionService.warn('', 'pleaseChoseDateOff')
                return;
            }
            this.onProcess({ disabled: true, date_off: date })
            return;
        }
        // this.onProcessWorkShift(date)
        this.openViews(event.day.events)
    }
    
    /* =========================== GET LIST =========================== */
    getList = (sendParams: any = { month: '' }) => {
        sendParams = {
            lastId: this.globals.lastIdDefault,
            keySearch: "",
            month: this.viewDate.getMonth() + 1,
            year: this.viewDate.getFullYear()
        }
        console.log("sendParams:", sendParams);
        Config_Calendar_Service.get_list$(sendParams, this.alertActionService)
            .pipe(take(1), finalize(() => this.loading = false))
            .subscribe((res) => {
                let data: ICalendar[] = res.data
                let items = []
                if (data.length > 0) {
                    for (let i = 0; i < data.length; i++) {
                        let item = {
                            id: data[i].id,
                            type: data[i].type,
                            title: data[i].note,
                            date_off: data[i].date_off,
                            start: moment(data[i].date_off, 'YYYYMMDD').toDate(),
                            height: (data[i].hours_off * 100) / 24,
                            color: data[i].colors,
                            hidden: 1,
                            list_work_id: data[i].list_work_shift_id,
                        }
                        items.push(item)
                    }
                }
                console.log("items:",items);
                console.log("data:",res.data);
                this.event.data = items
            })
    }

    /* =========================== UPDATE AND INSERT =========================== */
    onProcess(item: any = {}) {
        const dialogRef = this.dialog.open(ProcessComponent, {
            width: "350px",
            disableClose: true,
            data: item,
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
            if (result == true) {
                this.getList();
            }
        });
    }
    // 
    openViews(item: any[] = []) {
        const dialogRef = this.dialog.open(ViewsComponent, {
            width: "350px",
            disableClose: true,
            data: { item: item },
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
            if (result == true) {
                this.getList();
            }
        });
    }
    /* =========================== UPDATE AND INSERT =========================== */
    onProcessWorkShift() {
        const dialogRef = this.dialog.open(ProcessWorkShiftComponent, {
            width: "400px",
            disableClose: true,
            data: {},
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
            if (result == true) {
                this.getList();
            }
        });
    }
}