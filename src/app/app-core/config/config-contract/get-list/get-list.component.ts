import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";
import { IContract } from "~/services/api/config";
import { Config_ContractService } from "~/services/api/config/config_contract.service";
import { Table } from "~/utils/models/table.interface";
import { ConfigContractProcess } from "../process/process.component";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";

@Component({
    selector:'app-get-list-config-contract',
    templateUrl:"./get-list.component.html"
})
export class Config_ContractGetList{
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
      table: Table<IContract, IParamGetList> = {
        cols: [
          { title: 'stt', field: 'index', show: true, sort: false },
          { title: 'CodeContract',field:'codeContract', show: true, sort: true },
          { title: 'NameContract', field: 'name', show: true, sort: true },
          { title: 'TypeContract', field: 'type_contract', show: true, sort: true },
          { title: 'MonthValue', field: 'month_value', show: true, sort: true },
          { title: "note", field: 'note', show: true, sort: true, },
          { title: 'updateName', field: 'update_name', show: true, sort: true },
          { title: 'dateUpdate', field: 'update_date', type: 'date', show: true, sort: true },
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
        Config_ContractService.get_list$(this.table.params, this.alertActionService)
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
      onProcess(item: Partial<IContract>) {
              const dialogRef = this.dialog.open(ConfigContractProcess, {
                  width: "450px",
                  disableClose: true,
                  data: item,
              });
              dialogRef.afterClosed().pipe(take(1)).subscribe((result: any) => {
                  if (result == true) {
                      this.getList({});
                  }
              });
          }
      onOpenPopupConfirmDelete(item: IContract): void {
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
                      Config_ContractService.delete$({ id: item.id }, this.alertActionService)
                          .pipe(take(1), finalize(() => { }))
                          .subscribe(() => {
                              this.getList({});
                          })
                  })
              );
          }
}