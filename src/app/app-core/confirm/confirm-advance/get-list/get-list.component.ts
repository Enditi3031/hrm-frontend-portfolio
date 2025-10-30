import { da } from 'date-fns/locale';
import { debounceTime, distinctUntilChanged, finalize } from "rxjs/operators";
import { Hrm_Salary_Advance_Service } from "./../../../../services/api/hrm/salary_advance.service";
import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subject, Subscription } from "rxjs";
import { take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";
import { IHrmSalaryAdvance } from "~/services/api/hrm";
import { Table } from "~/utils/models/table.interface";

import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { StatusAbsent, ViewStatusPay } from "~/utils";
import * as moment from "moment";
import { ProcessConfirmAdvanceComponent } from "../process/process.component";
import { ProcessConfirmRejectComponent } from "../process/process-reject.component";
import { ProcessComfirmApproveComponent } from "../process/process-approve.component";


@Component({
  selector: "app-get-list-advance",
  templateUrl: "./get-list.component.html",
})
export class GetListComfirmAdvanceComponent {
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
  table: Table<IHrmSalaryAdvance, IParamGetList> = {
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
        title: "paymentDate",
        field: "payment_date",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "statusPayment",
        field: "payment_content",
        type: "status",
        status_key: "payment_status",
        status_color: StatusAbsent,
        show: true,
        sort: true,
      },
      { title: "note", field: "note", show: true, sort: true },
      {
        title: "lastUpdateUsername",
        field: "updateUserId",
        show: true,
        sort: true,
      },
      {
        title: "updateTime",
        field: "updateDate",
        type: "date",
        show: true,
        sort: true,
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
  getList = (sendParams: Partial<IParamGetList>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
      status: sendParams.status ?? "0",
    };
    Hrm_Salary_Advance_Service.get_list$(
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

  //==========================DIALOG PROCESS CONFIG BANK==========================
  onProcess = (item?: Partial<IHrmSalaryAdvance>) => {
    const dialogRef = this.dialog.open(ProcessConfirmAdvanceComponent, {
      width: "450px",
      // disableClose: true,
      data: item || {},
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result: any) => {
        if (result == true) {
          this.getList({});
        }
      });
  };

  onOpenPopupConfirmDelete(item: IHrmSalaryAdvance): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "confirmDelete",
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
        Hrm_Salary_Advance_Service.delete$(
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
  //=========================== FILTER STATUS ===========================
  onStatusFilterChange() {
    this.getList({});
  }

  onReject(item: IHrmSalaryAdvance) {
    const dialogRef = this.dialog.open(ProcessConfirmRejectComponent, {
      width: "450px",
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

  onAgree(item: IHrmSalaryAdvance) {
    const dialogRef = this.dialog.open(ProcessComfirmApproveComponent, {
      width: "450px",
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
