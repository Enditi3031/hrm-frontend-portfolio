import { Component, Input } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { TranslateService } from "@ngx-translate/core";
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
import { IParamGetList } from "~/services/api";
import { IHrmAbsent } from "~/services/api/hrm";
import { Hrm_AbsentService } from "~/services/api/hrm/absent.service";
import { ExcelService } from "~/services/export/export-excel.service";
import { Table } from "~/utils/models/table.interface";

@Component({
  selector: "app-get-list-hrm-calendar",
  templateUrl: "./get-list.html",
})
export class GetListCalendarComponent {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService,
    private _translate: TranslateService,
    private ExcelService: ExcelService
  ) {}

  @Input() excelCols: any;
  @Input() hinNameExcel = "";
  @Input() titleList = "";
  @Input() isShowHiddenTypeCurrency = false;

  private searchSubject = new Subject<string>();
  subs = new Subscription();
  loading = true;

  isShowingAll: boolean = false;
  viewDate: Date = new Date();
  currentMonth: string = "";

  table: Table<IHrmAbsent, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "staffName", field: "hrm_staff_name", show: true, sort: true },
      { title: "department", field: "department_name", show: true, sort: true },
      { title: "position", field: "position_name", show: true, sort: true },
      { title: "absent", field: "name_config_absent", show: true, sort: true },
      // { title: "createDate", field: "createDate", show: true, sort: true },
      {
        title: "day_absent",
        field: "day_absent",
        type: "number",
        show: true,
        sort: true,
      },
      {
        title: "datestart_off",
        field: "datestart_off",
        type: "date",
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
    this.updateCurrentMonth();
    this.getList({});
    this.subs.add(
      this.searchSubject
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe((value) => {
          this.getList({ keySearch: value });
        })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  getList = (sendParams: Partial<IParamGetList>) => {
    this.loading = true;
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
      status: sendParams.status ?? "1",
    };

    Hrm_AbsentService.get_list$(this.table.params, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        // Lọc trạng thái đã duyệt
        const approved = (res.data ?? []).filter(
          (item: IHrmAbsent) => item.status_id === "1"
        );

        // Lọc theo tháng hiện tại (dựa vào createDate)
        const currentMonth = moment(this.viewDate).format("YYYYMM");
        const filteredByMonth = approved.filter((item: any) => {
          if (!item.createDate) return false;
          const itemMonth = item.createDate.substring(0, 6); // YYYYMM
          return itemMonth === currentMonth;
        });

        
        this.table.data = filteredByMonth.map((item, index) => ({
          ...item,
          index: index + 1,
        }));
        this.table.total = filteredByMonth.length;
        this.table.lastId = res.lastId;
      });
  };

  getDisplayMonthYear(): string {
    if (this.isShowingAll) return "-/-";
    return moment(this.viewDate).format("MM - YYYY");
  }

  onPreviousMonth(): void {
    this.viewDate = moment(this.viewDate).subtract(1, "month").toDate();
    this.updateCurrentMonth();
    this.getList({});
  }

  onNextMonth(): void {
    this.viewDate = moment(this.viewDate).add(1, "month").toDate();
    this.updateCurrentMonth();
    this.getList({});
  }

  onToday(): void {
    this.viewDate = new Date();
    this.updateCurrentMonth();
    this.getList({});
  }

  private updateCurrentMonth(): void {
    this.currentMonth = moment(this.viewDate).format("YYYYMM");
  }

  onSearch(event: KeyboardEvent) {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value.trim());
  }
}
