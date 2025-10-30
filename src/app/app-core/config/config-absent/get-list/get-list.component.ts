import { Component, OnDestroy, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IParamGetList } from "~/services/api";
import { IAbsent } from "~/services/api/config";
import { Config_AbsentService } from "~/services/api/config/config_absent.service";
import { Table } from "~/utils/models/table.interface";
import { ConfigAbsentProcessComponent } from "../process/process.component";

@Component({
    selector:"app-get-list-config-absent",
    templateUrl:"./get-list.component.html"
})
export class ConfigAbsentGetListComponent implements OnInit,OnDestroy{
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
      table: Table<IAbsent, IParamGetList> = {
        cols: [
          { title: 'stt', field: 'index', show: true, sort: false },
          { title: 'codeAbsent', field: 'codeAbsent', show: true, sort: true },
          { title: 'nameAbsent', field: 'name', show: true, sort: true },
          { title: 'nameTypeAbsent', field: 'name_type_absent', show: true, sort: true },
          { title: 'note', field: 'note', show: true, sort: true },
          { title: "updateName", field: 'last_update_name', show: true, sort: true, },
          { title: 'dateUpdate', field: 'last_update_date',type:'date', show: true, sort: true },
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
        Config_AbsentService.get_list$(this.table.params, this.alertActionService)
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
      onProcess(item: Partial<IAbsent>) {
              const dialogRef = this.dialog.open(ConfigAbsentProcessComponent, {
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
      onOpenPopupConfirmDelete(item: IAbsent): void {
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
                      Config_AbsentService.delete$({ id: item.id }, this.alertActionService)
                          .pipe(take(1), finalize(() => { }))
                          .subscribe(() => {
                              this.getList({});
                          })
                  })
              );
          }
}