import { Component, Input } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { id } from "date-fns/locale";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList, IParamGetListByStaff } from "~/services/api";
import { IDependents, IHrmContract } from "~/services/api/hrm";

import { Table } from "~/utils/models/table.interface";

import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { Hrm_Contract_Service } from "~/services/api/hrm/contract.service";
import { Hrm_ContractProcess } from "../process/process.component";

@Component({
  selector: "app-main-contract",
  templateUrl: "./main.component.html",
})
export class MainContractComponent {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  public id: number = 0;
  lastIdDefault = 0;
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams: any = {};
  table: Table<IHrmContract, IParamGetListByStaff> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "codeContract",
        field: "code_contract",
        show: true,
        sort: true,
      },
      {
        title: "config_contract",
        field: "config_contract_name",
        show: true,
        sort: true,
      },
      {
        title: "MonthValue",
        field: "month_value",
        show: true,
        sort: true,
      },
      // {
      //   title: "time_start_contract",
      //   field: "time_start_contract",
      //   type:"date",
      //   show: true,
      //   sort: true,
      // },
      // {
      //   title: "time_end_contract",
      //   field: "time_end_contract",
      //   type:"date",
      //   show: true,
      //   sort: true,
      // },
       {
        title: "start_time",
        field: "time_start",
        type:"date",
        show: true,
        sort: true,
      },
       {
        title: "end_time",
        field: "time_end",
        type:"date",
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
  getList = (sendParams: Partial<IParamGetListByStaff>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
      id: this.id ?? 0
    };
    Hrm_Contract_Service.get_by_staff$(this.table.params, this.alertActionService)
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

  receiveGroupId(e: number) {
    this.id = e;
    //console.log("id_staff", this.id);
    this.getList({});
  }
  onProcess(item: IDependents) {
    const dialogRef = this.dialog.open(Hrm_ContractProcess, {
      width: "600px",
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
  onOpenPopupConfirmDelete(item: IDependents) {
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
        Hrm_Contract_Service.delete$({ id: item.id }, this.alertActionService)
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
