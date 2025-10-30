import { Component } from "@angular/core";
import { finalize, take } from "rxjs/operators";
import { IParamGetList } from "~/services/api";
import { ITaxDeduction, ITaxPersional } from "~/services/api/config";
import { Config_TaxPersionalService } from "~/services/api/config/config-tax/config-tax-persional.services";

import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { globals } from "~/common-globals";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert";
import { Subscription } from "rxjs";
import { Table } from "~/utils/models/table.interface";
import { Config_TaxDeductedService } from "~/services/api/config/config-tax/config-tax-deducted.services";
import { TaxDeductionProcess } from "../process/process.component";

@Component({
    selector:'app-get-list-tax-persional',
    templateUrl:'./get-list.component.html'
})
export class TaxDeductionGetList{
    constructor(
        public globals: globals,
        public dialog: MatDialog,
        private alertActionService: AlertActionService
      ) {}
      loading = true;
      flags = true;
      subs = new Subscription();
      sendParams: any = {};
      table: Table<ITaxDeduction, IParamGetList> = {
        cols: [
          { title: "stt", field: "index", show: true, sort: false },
          { title: "regulation_ref", field: "regulation_ref", show: true, sort: true },
          //{ title: "deducted_type", field: "deducted_type", show: true, sort: true },
          { title: "deducted_name", field: "deducted_name", show: true, sort: true },
          { title: "amount_deducted", field: "amount", type:'money', show: true, sort: true },
          { title: "effective_date", field: "effective_date",type:'date', show: true, sort: true },
          { title: "expired_date", field: "expired_date", type:'date', show: true, sort: true },
          { title: "note", field: "note", show: true, sort: true },
          { title: "updateName", field: "date_create",type:'date', show: true, sort: true },
          { title: "dateUpdate", field: "user_create",type:'date', show: true, sort: true },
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
          status: sendParams.status ?? "all",
        };
        Config_TaxDeductedService.get_list$(
          this.table.params,
          this.alertActionService
        )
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
      onProcess(item: Partial<ITaxDeduction>) {
        const dialogRef = this.dialog.open(TaxDeductionProcess, {
          width: "400px",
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
      onOpenPopupConfirmDelete(item: ITaxDeduction): void {
        const dialogRef = this.dialog.open(ComponentAlertDialog, {
          data: {
            message: "alertDelete",
            action: "delete",
            params: {
              titleMessage: "",
              name: '',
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
            Config_TaxDeductedService.delete$(
              { id: item.id },
              this.alertActionService
            )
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