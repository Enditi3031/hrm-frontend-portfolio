import { Component } from "@angular/core";
import { finalize, take } from "rxjs/operators";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IHrmAbsent, IHrmProcessAbsent } from "~/services/api/hrm";
import { Hrm_AbsentService } from "~/services/api/hrm/absent.service";
import { ProcessHrmAbsent } from "../process/process.component";
import { IParamGetList } from "~/services/api";
import { Subscription } from "rxjs";
import { AlertActionService } from "~/component/alert";
import { globals } from "~/common-globals";
import { MatDialog } from "@angular/material/dialog";
import { Table } from "~/utils/models/table.interface";
import { ObjectBlockColor, StatusAbsent } from "~/utils";

@Component({
  selector: "app-get-list-hrm-absent",
  templateUrl: "./get-list.component.html",
})
export class GetListHrmAbsent {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  selectedStatuses: number[] = []; 
  lastIdDefault = 0;
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams: any = {};
  table: Table<IHrmAbsent, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "staffName", field: "hrm_staff_name", show: true, sort: true },
      { title: "department", field: "department_name", show: true, sort: true },
      { title: "position", field: "position_name", show: true, sort: true },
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
    Hrm_AbsentService.get_list$(this.table.params, this.alertActionService)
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
    const dialogRef = this.dialog.open(ProcessHrmAbsent, {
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
  onOpenPopupConfirmDelete(item: IHrmAbsent): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "",
          name: item.hrm_staff_name,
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
        Hrm_AbsentService.delete$({ id: item.id }, this.alertActionService)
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
}
