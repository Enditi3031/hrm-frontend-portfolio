import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";
import { HistorySalary_Service } from "~/services/api/category/history-salary.service";
import { IHrmSalaryHistory } from "~/services/api/category/salary.interface";
import { Table } from "~/utils/models/table.interface";
import { ProcessComponent } from "../process/process";
import { StatusAbsent } from "~/utils";

@Component({
  selector: "app-salary-history",
  templateUrl: "./get-list.html",
})
export class GetListHistorySalaryComponent {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  loading = false;
  flags = true;
  subs = new Subscription();
  sendParams = {};
  table: Table<IHrmSalaryHistory, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "staffName",
        field: "hrm_staff_name",
        show: true,
        sort: true,
      },
      {
        title: "email",
        field: "hrm_staff_mail",
        show: true,
        sort: true,
      },
      {
        title: "department",
        field: "department_name",
        show: true,
        sort: true,
      },
      {
        title: "position",
        field: "position_name",
        show: true,
        sort: true,
      },
      {
        title: "salaryCircleStart",
        field: "salary_circle_start",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "salaryCircleEnd",
        field: "salary_circle_end",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "base_salary",
        field: "base_salary",
        type: "currency",
        show: true,
        sort: true,
      },
      {
        title: "net_salary",
        field: "net_salary",
        type: "currency",
        show: true,
        sort: true,
      },
      {
        title: "bonus",
        field: "bonus",
        type: "currency",
        show: true,
        sort: true,
      },
      {
        title: "totalExDeductionSlip",
        field: "deduction",
        type: "currency",
        show: true,
        sort: true,
      },
      {
        title: "statusPayment",
        field: "payment_note",
        type: "status",
        status_key: "payment_status",
        status_color: StatusAbsent,
        show: true,
        sort: true,
      },
      {
        title: "paymentDate",
        field: "payment_date",
        show: true,
        sort: true,
        type: "date",
      },
      { title: "invoiceNumber", field: "invoice_code", show: true, sort: true },
      { title: "note", field: "note", show: true, sort: true },
      { title: "action", field: "action", show: true, sort: false },  
    ],
    data: [],
    total: 0,
    lastId: 999999999999,
    valueSearch: "",
  };

  ngOnInit(): void {
    this.getList({});
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  //=========================================GET LIST=========================================
  getList = (sendParams: Partial<IParamGetList>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
    };
    HistorySalary_Service.get_list$(this.table.params, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.table.data = res.data;
        this.table.total = res.rowTotal;
        this.table.lastId = res.lastId;
      });
  };

  onProcess = (item?: Partial<IHrmSalaryHistory>) => {
    const dialogRef = this.dialog.open(ProcessComponent, {
      width: "450px",
      disableClose: true,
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

  //=========================== FILTER STATUS ===========================
  onStatusFilterChange() {
    this.getList({});
  }
}
