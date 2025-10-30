import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IBank } from "~/services/api/config";
import { Config_ConfigBankService } from "~/services/api/config/config_bank.service";
import { IParamGetList } from "~/services/api/param.interface";
import { Table } from "~/utils/models/table.interface";
import { ConfigBankProcess } from "../process/process.component";

@Component({
    selector:"app-get-list-config-bank",
    templateUrl:"./get-list.component.html"
})
export class ConfigBankGetListComponent{
    constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  lastIdDefault = 0;
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams:any = {};
  table: Table<IBank, IParamGetList> = {
    cols: [
      { title: 'stt', field: 'index', show: true, sort: false },
      { title: 'CodeBank', field: 'code', show: true, sort: true },
      { title: 'NameBank', field: 'name', show: true, sort: true },
      { title: 'ShortNameBank', field: 'short_name', show: true, sort: true },
      { title: 'Bin', field: 'bin', show: true, sort: true },
      { title: "Logo", field: 'logo',type:'img', show: true, sort: true, },
      // { title: 'createName', field: 'update_userid', show: true, sort: true },
      // { title: 'createDate', field: 'update_time', type: 'datetime', show: true, sort: true },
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
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
    };
    Config_ConfigBankService.get_list$(this.table.params, this.alertActionService)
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
  onProcess(item: Partial<IBank>) {
          const dialogRef = this.dialog.open(ConfigBankProcess, {
              width: "550px",
              disableClose: true,
              data: item,
          });
          dialogRef.afterClosed().pipe(take(1)).subscribe((result: any) => {
              if (result == true) {
                  this.getList({});
              }
          });
      }
  onOpenPopupConfirmDelete(item: IBank): void {
          const dialogRef = this.dialog.open(ComponentAlertDialog, {
              data: {
                  message: "alertDelete",
                  action: "delete",
                  params: {
                      titleMessage: "",
                      name: item.name,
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
                  Config_ConfigBankService.delete$({ id: item.id }, this.alertActionService)
                      .pipe(take(1), finalize(() => { }))
                      .subscribe(() => {
                          this.getList({});
                      })
              })
          );
      }
}