import { Component, Input } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { id } from "date-fns/locale";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList, IParamGetListByStaff } from "~/services/api";
import { IDependents, IHrmSocialInsurance } from "~/services/api/hrm";
import { Hrm_Dependent_Service } from "~/services/api/hrm/dependent.service";
import { Table } from "~/utils/models/table.interface";

import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { Hrm_Social_Insurance_Service } from "~/services/api/hrm/social_insurance.service";
import { HrmSocialInsuranceProcess } from "../process/process.component";

@Component({
  selector: "app-main-insurance",
  templateUrl: "./main.componenet.html",
})
export class MainComponent {
 constructor(
     public globals: globals,
     public dialog: MatDialog,
     private alertActionService: AlertActionService
   ) {}
   public id: number;
   lastIdDefault = 0;
   loading = true;
   flags = true;
   subs = new Subscription();
   sendParams: any = {};
   table: Table<IHrmSocialInsurance, IParamGetListByStaff> = {
     cols: [
       { title: "stt", field: "index", show: true, sort: false },
       { title: "staffName", field: "staff_name", show: true, sort: true },
       { title: "department", field: "deparment_name", show: true, sort: true },
       { title: "position", field: "position_name", show: true, sort: true },
       { title: "name_config_insurance", field: "name_config_insurance", show: true, sort: true },
       { title: "amountInsurance", field: "amount",type:'money', show: true, sort: true },
       {
         title: "day_start",
         field: "start_date",
         type: "date",
         show: true,
         sort: true,
       },
       {
         title: "day_end",
         field: "end_date",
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
   //==========================GET LIST CONFIG BANK==========================
   getList = (sendParams: Partial<IParamGetListByStaff>) => {
     this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
      id: this.id ?? 6
     };
     Hrm_Social_Insurance_Service.get_by_staff$(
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

  receiveGroupId(e: number) {
    this.id = e;
    //console.log("id_staff", this.id);
    this.getList({});
  }
  onProcess(item: IDependents) {
    const dialogRef = this.dialog.open(HrmSocialInsuranceProcess, {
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
        Hrm_Dependent_Service.delete$({ id: item.id }, this.alertActionService)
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
