import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";
import { IHRMAllowance } from "~/services/api/category/allowance.interface";
import { Allowance_Service } from "~/services/api/category/allowance.service";
import { Table } from "~/utils/models/table.interface";

import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { ProcessHrmAllowanceComponent } from "../process/process";


@Component({
    selector: "app-salary-allowance",
    templateUrl: "./get-list.html",

})

export class GetListHrmAllowanceComponent {
         constructor(
            public globals: globals,
            public dialog: MatDialog,
            private alertActionService: AlertActionService
          ) {}
        
          loading = false;
          flags = true;
          subs = new Subscription();
          sendParams = {};
          table: Table<IHRMAllowance, IParamGetList> = {
            cols: [
              { title: "stt", field: "index", show: true, sort: false },
              {
                title: "staff_name",
                field: "staff_name",
        
                show: true,
                sort: true,
              },
              {
                title: "namePosition",
                field: "namePosition",
        
                show: true,
                sort: true,
              },
              {
                title: "nameDepartment",
                field: "nameDepartment",
        
                show: true,
                sort: true,
              },
        
              {
                title: "allowanceType",
                field: "allowanceName",
                show: true,
                sort: true,
              },
              // {
              //   title: "allowanceType",
              //   field: "allowanceType",
              //   show: true,
              //   sort: true,
              // },
              {
                title: "allowanceTypeDesc",
                field: "allowanceTypeDesc",
                show: true,
                sort: true,
              },
              {
                title: "actual_amount",
                field: "actual_amount",
                type: "money",
                show: true,
                sort: true,
              },
        
              {
                title: "start_time",
                field: "start_time",
                type: "date",
                show: true,
                sort: true,
              },
              {
                title: "end_time",
                field: "end_time",
                type: "date",
                show: true,
                sort: true,
              },
              ,
              // {
              //   title: "codeDepartment",
              //   field: "codeDepartment",
        
              //   show: true,
              //   sort: true,
              // },
        
              // {
              //   title: "codePosition",
              //   field: "codePosition",
        
              //   show: true,
              //   sort: true,
              // },
        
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
            lastId: 999999999999,
            valueSearch: "",
          };
        
          ngOnInit(): void {
            this.getList({});
          }
        
          ngOnDestroy(): void {
            this.subs.unsubscribe();
          }
        
          getList = (sendParams: Partial<IParamGetList>) => {
            this.table.params = {
              lastId: sendParams.lastId || this.globals.lastIdDefault,
              keySearch: sendParams.keySearch ?? "",
              start_date: sendParams.start_date ?? "",
              end_date: sendParams.end_date ?? "",
            };
            Allowance_Service.get_list$(this.table.params, this.alertActionService)
              .pipe(
                take(1),
                finalize(() => {
                  this.loading = false;
                })
              )
              .subscribe((res) => {
                this.table.data = res.data;
        
                this.table.total = res.rowTotal;
                this.table.lastId = res.lastId;
              });
          };
        
          onProcess(item: Partial<IHRMAllowance>) {
            const dialogRef = this.dialog.open(ProcessHrmAllowanceComponent, {
              width: "500px",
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
        
          onOpenPopupConfirmDelete(item: IHRMAllowance): void {
            // Logic xóa
            const dialogRef = this.dialog.open(ComponentAlertDialog, {
              data: {
                message: "alertDeleteAllowance",
                action: "delete",
                params: {
                  titleMessage: "",
                  allowanceName: item.allowanceName,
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
                Allowance_Service.delete$({ id: item.id }, this.alertActionService)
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