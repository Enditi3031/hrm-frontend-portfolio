import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";
import { IHrmLeaveBalance } from "~/services/api/hrm";
import { Hrm_LeaveRemainService } from "~/services/api/hrm/leave_remain.service";
import { Table } from "~/utils/models/table.interface";
import { ProcessLeaveRemain } from "../process/process";
import { ta } from "date-fns/locale";

@Component({
  selector: "app-get-list-remain",
  templateUrl: "./get-list-remain.html",
})
export class GetListRemainComponent {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  lastIdDefault = 0;
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams: any = {};
  table: Table<IHrmLeaveBalance, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "staffName", field: "hrm_staff_name", show: true, sort: true },
      { title: "department", field: "department_name", show: true, sort: true },
      { title: "position", field: "position_name", show: true, sort: true },
      {
        title: "day_absent",
        field: "total_days",
        type: "number",
        show: true,
        sort: true,
      },
      {
        title: "usedDay",
        field: "used_days",
        type: "number",
        show: true,
        sort: true,
      },
      {
        title: "remainingDay",
        field: "remaining_days",
        type: "number",
        show: true,
        sort: true,
      },
      {
        title: "carryForward",
        field: "carry_forward_days",
        type: "number",
        show: true,
        sort: true,
      },
      {
        title: "dateUpdate",
        field: "updated_at",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "lastUpdateUsername",
        field: "updated_by",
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
    };
    Hrm_LeaveRemainService.get_list$(this.table.params, this.alertActionService)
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
        console.log(this.table.data);
      });
  };
  //=========================== PROCESS ===========================
  onProcess(item: Partial<IHrmLeaveBalance>): void {
    const dialogRef = this.dialog.open(ProcessLeaveRemain, {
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
  // ==================== FILTER STATUS ===========================
  onStatusFilterChange() {
    this.getList({});
  }
}
