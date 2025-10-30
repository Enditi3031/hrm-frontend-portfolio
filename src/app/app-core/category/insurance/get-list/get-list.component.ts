import { Component } from "@angular/core";
import { finalize, take } from "rxjs/operators";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IInsurance } from "~/services/api/config";
import { Config_InsuranceService } from "~/services/api/config/config_insurance.service";
import { ProcessInsurance } from "../process/process.component";
import { IParamGetList } from "~/services/api";
import { globals } from "~/common-globals";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert";
import { Subscription } from "rxjs";
import { Table } from "~/utils/models/table.interface";

@Component({
    selector:"app-get-list-insurance",
    templateUrl:"./get-list.component.html"
})
export class InsuranceGetList{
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
          table: Table<IInsurance, IParamGetList> = {
            cols: [
              { title: 'stt', field: 'index', show: true, sort: false },
              { title: 'code', field: 'code_insurance', show: true, sort: true },
              { title: 'name', field: 'name_insurance', show: true, sort: true },
              { title: 'percent_employee', field: 'percent_employee', type:'percent', show: true, sort: true },
              { title: 'percent_company', field: 'percent_company', type:'percent', show: true, sort: true },
              { title: 'effective_date', field: 'effective_date',type:'date', show: true, sort: true },
              { title: 'note', field: 'note', show: true, sort: true },
              { title: "dateUpdate", field: 'create_time',type:'date', show: true, sort: true, },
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
            Config_InsuranceService.get_list$(this.table.params, this.alertActionService)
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
          onProcess(item: Partial<IInsurance>) {
                  const dialogRef = this.dialog.open(ProcessInsurance, {
                      width: "500px",
                      disableClose: true,
                      data: item,
                  });
                  dialogRef.afterClosed().pipe(take(1)).subscribe((result: any) => {
                      if (result == true) {
                          this.getList({});
                      }
                  });
              }
          onOpenPopupConfirmDelete(item: IInsurance): void {
                  const dialogRef = this.dialog.open(ComponentAlertDialog, {
                      data: {
                          message: "alertDelete",
                          action: "delete",
                          params: {
                              titleMessage: "",
                              name: item.name_insurance,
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
                          Config_InsuranceService.delete$({ id: item.id }, this.alertActionService)
                              .pipe(take(1), finalize(() => { }))
                              .subscribe(() => {
                                  this.getList({});
                              })
                      })
                  );
              }
}