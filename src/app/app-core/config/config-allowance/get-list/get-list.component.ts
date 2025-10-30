import { Component } from "@angular/core";
import { finalize, take } from "rxjs/operators";
import { Config_AllowanceService } from "~/services/api/config/config_allowance.service";
import { ConfigAllowanceProcess } from "../process/process.component";
import { IAllowance } from "~/services/api/config";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IParamGetList } from "~/services/api";
import { Subscription } from "rxjs";
import { Table } from "~/utils/models/table.interface";
import { globals } from "~/common-globals";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert";

@Component({
    selector:"app-get-list-config-allowance",
    templateUrl:"./get-list.component.html",
})
export class ConfigAllowanceGetListComponent{
    constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams: any = {};
  table: Table<IAllowance, IParamGetList> = {
    cols: [
      { title: 'stt', field: 'index', show: true, sort: false },
      { title: 'CodeAllowance', field: 'code', show: true, sort: true },
      { title: 'NameAllowance', field: 'name', show: true, sort: true },
      { title: 'TypeAllowance', field: 'type_allowance', show: true, sort: true },
      { title: 'Deducted', field: 'deducted_by', show: true, sort: true },
      { title: 'AmountAllowance', field: 'amount', type: 'money', show: true, sort: true },
      { title: 'note', field: 'note', show: true, sort: true },
      { title: 'updateName', field: 'last_staff_name', show: true, sort: true },
      { title: 'dateUpdate', field: 'last_date', type: 'date', show: true, sort: true },
      { title: 'action', field: 'action', type: 'action', show: true, sort: true },
    ],
    data: [],
    total: 0,
    lastId: 9999999999,
    valueSearch: '',
  };
  ngOnInit(): void {
    this.getList({});
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
  //==========================GET LIST CONFIG BANK==========================
  getList = (sendParams: Partial<IParamGetList>) => {
    // this.table.params = {
    //   lastId: sendParams.lastId || this.globals.lastIdDefault,
    //   keySearch: sendParams.keySearch ?? '',
    //   start_date: sendParams.start_date ?? '',
    //   end_date: sendParams.end_date ?? '',
    // };
    // Config_AllowanceService.get_list$(this.table.params, this.alertActionService)
    //   .pipe(
    //     take(1),
    //     finalize(() => {
    //       this.loading = false;
    //     })
    //   )
    //   .subscribe((res) => {
    //     this.table.data = res.data ?? [];
    //     this.table.total = res.rowTotal ?? 0;
    //     this.table.lastId = res.lastId;
    //   });
  };
  //=========================== PROCESS ===========================
  onProcess(item: Partial<IAllowance>) {
    const dialogRef = this.dialog.open(ConfigAllowanceProcess, {
      width: '800px',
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
  onOpenPopupConfirmDelete(item: IAllowance): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: 'alertDelete',
        action: 'delete',
        params: {
          titleMessage: '',
          name: item.name,
        },
        icon: 'question_mark',
      },
    });
    this.subs.add(
      dialogRef.afterClosed().subscribe((result: any) => {
        if (!result) {
          dialogRef.close();
          return;
        }
        Config_AllowanceService.delete$({ id: item.id }, this.alertActionService)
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