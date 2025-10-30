import { color } from "@amcharts/amcharts4/core";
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
import { IParamGetListByStaff } from "~/services/api";
import { IHrmSalaryAdvance } from "~/services/api/hrm";
import { Hrm_Salary_Advance_Service } from "~/services/api/hrm/salary_advance.service";
import { Table } from "~/utils/models/table.interface";
import { ReqAdvanceProcess } from "../process/process";
import { StatusAbsent, ViewStatusPay } from "~/utils";

@Component({
  selector: "app-get-list-req-advance",
  templateUrl: "./get-list.html",
})
export class GetListReqAdvance {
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
  public dataList = ViewStatusPay;
  table: Table<IHrmSalaryAdvance, IParamGetListByStaff> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "staffName", field: "hrm_staff_name", show: true, sort: true },
      { title: "email", field: "hrm_staff_email", show: true, sort: true },
      { title: "phone", field: "hrm_staff_phone", show: true, sort: true },
      {
        title: "advanceAmount",
        field: "advance_amount",
        type: "number",
        show: true,
        sort: true,
      },
      {
        title: "requestDate",
        field: "request_date",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "content",
        field: "payment_content",
        type: "status",
        status_key: "payment_status",
        status_color: StatusAbsent,
        show: true,
        sort: true,
      },
      {
        title: "paymentDate",
        field: "payment_date",
        type: "date",
        show: true,
        sort: true,
      },
      { title: "numberBill", field: "invoice_code", show: true, sort: true },
      { title: "note", field: "note", show: true, sort: true },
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

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  //==========================GET LIST CONFIG BANK==========================
  getList = (sendParams: Partial<IParamGetListByStaff>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch || "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
      status: sendParams.status ?? "0",
      id: this.globals.info.employee_id ?? 0,
    };
    console.log("table params",this.table.params);
    Hrm_Salary_Advance_Service.get_by_staff$(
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
        console.log(res);
        this.table.data = res.data ?? [];
        this.table.total = res.rowTotal ?? 0;
        this.table.lastId = res.lastId;
      });
  };

  onProcess(item: Partial<IHrmSalaryAdvance>) {
    const dialogRef = this.dialog.open(ReqAdvanceProcess, {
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
  onSearch(event: KeyboardEvent) {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value.trim());
  }
  private statusMap: Record<string, number | string> = {
    all: "all",
    unpaid: "0",
    paid: "1",
    
  };

  changeViewStatusPay(event: any) {
    const selectedStatus = typeof event === "string" ? event : event?.id;

    const mappedStatus = this.statusMap[selectedStatus] ?? "all";

    this.table.params = {
      ...this.table.params,
      status: String(mappedStatus),
    };

    this.getList({ status: this.table.params.status });
  }
}
