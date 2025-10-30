import { globals } from "~/common-globals";
import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert";
import { Subscription } from "rxjs";
import { IDiscipline } from "~/services/api/config";
import { IParamGetList } from "~/services/api";
import { Table } from "~/utils/models/table.interface";
import { IHrmDiscipline } from "~/services/api/hrm";
import { Hrm_DisciplineService } from "~/services/api/hrm/discipline.service";
import { finalize, take } from "rxjs/operators";
import { ProcessHrmDiscipline } from "../process/process.component";
import { StatusAbsent } from "~/utils";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";

@Component({
  selector: "app-get-list-discipline",
  templateUrl: "./get-list.component.html",
})
export class GetListHrmDiscipline {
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
  table: Table<IHrmDiscipline, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "name",
        field: "hrm_staff_name",
        show: true,
        sort: true,
      },
      { title: "position", field: "position_name", show: true, sort: true },
      { title: "department", field: "department_name", show: true, sort: true },
      {
        title: "nameDiscipline",
        field: "config_discipline_name",
        show: true,
        sort: true,
      },
      {
        title: "amountdiscipline",
        field: "actual_amount",
        type: "money",
        show: true,
        sort: true,
      },
      { title: "note", field: "note", show: true, sort: true },
      {
        title: "effectiveDate",
        field: "effective_date",
        type: "date",
        show: true,
        sort: true,
      },
      // { title: "confirmationName", field: "signer", show: true, sort: true },
      {
        title: "status",
        field: "status_name",
        type: "status",
        status_key: "status_id",
        status_color: StatusAbsent,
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

  //==========================GET LIST HRM BANK==========================
  getList = (sendParams: Partial<IParamGetList>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
    };
    Hrm_DisciplineService.get_list$(this.table.params, this.alertActionService)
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

  //========================== PROCESS ==========================
  onProcess(item: Partial<IHrmDiscipline>) {
    const dialogRef = this.dialog.open(ProcessHrmDiscipline, {
      width: "550px",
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

  onOpenPopupConfirmDelete(item: IHrmDiscipline): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDeleteDiscipline",
        action: "delete",
        params: {
          titleMessage: "",
          name: item.hrm_staff_name,
          date: item.decision_date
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
        Hrm_DisciplineService.delete$({ id: item.id }, this.alertActionService)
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
