import { Component } from "@angular/core";
import { finalize, take } from "rxjs/operators";
import { IHrmAbsent } from "~/services/api/hrm";
import { Hrm_AbsentService } from "~/services/api/hrm/absent.service";
import { ApproveLeaveProcess } from "../process/process.component";
import { IParamGetList, IParamGetListByStaff } from "~/services/api";
import { StatusAbsent, ViewStatus } from "~/utils";
import { globals } from "~/common-globals";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert";
import { Subject, Subscription } from "rxjs";
import { Table } from "~/utils/models/table.interface";

@Component({
  selector: "app-get-list-approve-leave",
  templateUrl: "./get-list.component.html",
})
export class ApproveLeaveGetList {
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
  public dataList = ViewStatus;
  table: Table<IHrmAbsent, IParamGetListByStaff> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "staffName", field: "hrm_staff_name", show: true, sort: true },
      { title: "department", field: "department_name", show: true, sort: true },
      { title: "position", field: "position_name", show: true, sort: true },
      { title: "absent", field: "name_config_absent", show: true, sort: true },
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
      {
        title: "status",
        field: "status_name",
        type: "status",
        status_key: "status_id",
        status_color: StatusAbsent,
        show: true,
        sort: true,
      },
      { title: "note_defuse", field: "note_defuse", show: true, sort: true },
      {
        title: "createDate",
        field: "createDate",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "dateUpdate",
        field: "updateDate",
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
    this.getList({});
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
  //==========================GET LIST CONFIG BANK==========================
  getList = (sendParams: Partial<IParamGetListByStaff>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
      status: sendParams.status ?? "all",
      id: this.globals.info.employee_id ?? 0,
    };
    Hrm_AbsentService.get_by_staff$(this.table.params, this.alertActionService)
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
  onProcess(item: Partial<IHrmAbsent>) {
    const dialogRef = this.dialog.open(ApproveLeaveProcess, {
      width: "650px",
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

  //=========================== FILTER STATUS AND SEARCH ===========================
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

  //=========================== CHANGE VIEW STATUS ===========================
  private statusMap: Record<string, number | string> = {
    all: "all",
    waiting: "0",
    approved: "1",
    rejected: "2",
  };

  changeViewStatus(event: any) {
    const selectedStatus = typeof event === "string" ? event : event?.id;

    const mappedStatus = this.statusMap[selectedStatus] ?? "all";

    this.table.params = {
      ...this.table.params,
      status: String(mappedStatus),
    };

    this.getList({ status: this.table.params.status });
  }
}
