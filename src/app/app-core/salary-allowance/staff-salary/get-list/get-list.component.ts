import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";
import { IHrmSalary } from "~/services/api/hrm";
import { Hrm_Salary_Service } from "~/services/api/hrm/salary.service";
import { Table } from "~/utils/models/table.interface";

import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { StaffSalaryProcess } from "../process/process.component";

@Component({
  selector: "app-get-list--hrm-salary",
  templateUrl: "./get-list.component.html",
})
export class StaffSalaryGetList {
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
  table: Table<IHrmSalary, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "nameSalary", field: "name", show: true, sort: false },
      { title: "staffName", field: "staff_name", show: true, sort: true },
      { title: "department", field: "department_name", show: true, sort: true },
      { title: "position", field: "position_name", show: true, sort: true },
      {
        title: "NameSalary",
        field: "name_config_salary",
        show: true,
        sort: true,
      },
      // {
      //   title: "note_config_salary",
      //   field: "note_config_salary",
      //   show: true,
      //   sort: true,
      // },
      {
        title: "actual_salary",
        field: "actual_salary",
        type: "money",
        show: true,
        sort: true,
      },
      {
        title: "day_start",
        field: "time_start",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "day_end",
        field: "time_end",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "note",
        field: "note",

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
  onTabChange(event: any) {
  console.log("Tab index:", event.index);   // index tab (0,1,2...)
  console.log("Tab:", event.tab);           // đối tượng tab
}

  //==========================GET LIST CONFIG BANK==========================
  getList = (sendParams: Partial<IParamGetList>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
    };
    Hrm_Salary_Service.get_list$(this.table.params, this.alertActionService)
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
  onProcess(item: Partial<IHrmSalary>) {
    const dialogRef = this.dialog.open(StaffSalaryProcess, {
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
  onOpenPopupConfirmDelete(item: IHrmSalary): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "",
          name: "",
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
        Hrm_Salary_Service.delete$({ id: item.id }, this.alertActionService)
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
}
