import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { ILateEarlyRequest } from "~/services/api/checkin/late-early.interface";
import { LateEarly_Service } from "~/services/api/checkin/late-early.service";

import { Table } from "~/utils/models/table.interface";
import { ComponentButtonModule } from "~/component/button";

@Component({
  selector: "app-late-early-request",
  templateUrl: "./get-list.html",
  styleUrls: [],
})
export class LateEarlyRequestGetListComponent {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams: any = {};
  table: Table<ILateEarlyRequest, any> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "staffName", field: "staff_name", show: true, sort: true },
      { title: "shiftName", field: "shift_note", show: true, sort: true },

      // {
      //   title: "status",
      //   field: "status_text",
      //   show: true,
      //   sort: true,
      // },
      { title: "requestType", field: "request_type", show: true, sort: true },
      {
        title: "Time",
        field: "time",
        type: "time",
        show: true,
        sort: true,
      },
      {
        title: "effectiveDate",
        field: "effective_date",
        type: "date",
        show: true,
        sort: true,
      },
      { title: "createdBy", field: "created_by", show: true, sort: true },
      {
        title: "createdAt",
        field: "created_at",
        type: "datetime",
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
  getList = (sendParams: Partial<any>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
      status: sendParams.status ?? "0",
    };
    LateEarly_Service.get_list$(this.table.params, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        console.log("API Data:", res.data);
        this.table.data = res.data ?? [];
        this.table.total = res.rowTotal ?? 0;
        this.table.lastId = res.lastId;
      });
  };
  //=========================== PROCESS ===========================
  onProcess(item: Partial<ILateEarlyRequest>) {
    // const dialogRef = this.dialog.open(Config_AllowanceProcess, {
    //   width: "800px",
    //   disableClose: true,
    //   data: item,
    // });
    // dialogRef
    //   .afterClosed()
    //   .pipe(take(1))
    //   .subscribe((result: any) => {
    //     if (result == true) {
    //       this.getList({});
    //     }
    //   });
  }
  onOpenPopupConfirmDelete(item: ILateEarlyRequest): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "",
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
        LateEarly_Service.delete$({ id: item.id }, this.alertActionService)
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
