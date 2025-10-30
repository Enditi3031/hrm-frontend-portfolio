import { Component, Input } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";
import { IHrmAbsent, IHrmSalary, IHrmSocialInsurance } from "~/services/api/hrm";
import { Hrm_Salary_Service } from "~/services/api/hrm/salary.service";
import { Hrm_Social_Insurance_Service } from "~/services/api/hrm/social_insurance.service";
import { Table } from "~/utils/models/table.interface";

@Component({
    selector:"app-get-by-staff-salary",
    templateUrl:"./get-list.component.html"
})
export class SalaryHrmGetList{
    @Input() id: number ;
     constructor(
        public globals: globals,
        public dialog: MatDialog,
        private alertActionService: AlertActionService
      ) {}
      lastIdDefault = 0;
      loading = false;
      flags = true;
      subs = new Subscription();
      sendParams: any = {};
      table: Table<IHrmSalary, {lastId: number;keySearch:string; start_date: string; end_date: string; id: number}> = {
        cols: [
          { title: "stt", field: "index", show: true, sort: false },
          { title: "name", field: "name", show: true, sort: true },
          { title: "NameSalary", field: "name_config_salary", show: true, sort: true },
          { title: "note_config_salary", field: "note_config_salary", show: true, sort: true},
          //{ title: "salary", field: "salary",type:'money', show: true, sort: true },
          { title: "actual_salary", field: "actual_salary",type:'money', show: true, sort: true },
          { title: "startTime", field: "time_start",type:'date', show: true, sort: true },
          { title: "endTime", field: "time_end",type:'date', show: true, sort: true },
          // { title: "", field: "action", show: true, sort: true },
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
          keySearch:sendParams.keySearch ?? "",
          start_date: sendParams.start_date ?? "",
          end_date: sendParams.end_date ?? "",
          id:this.id ?? 0
        };
        Hrm_Salary_Service.get_by_staff$(this.table.params,this.alertActionService)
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
      onProcess(item: Partial<IHrmSocialInsurance>) {
        // const dialogRef = this.dialog.open(ProcessHrmAbsent, {
        //   width: "450px",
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
      onOpenPopupConfirmDelete(item: IHrmSocialInsurance): void {
        // const dialogRef = this.dialog.open(ComponentAlertDialog, {
        //   data: {
        //     message: "alertDelete",
        //     action: "delete",
        //     params: {
        //       titleMessage: "",
        //       name: item.hrm_staff_name,
        //     },
        //     icon: "question_mark",
        //   },
        // });
        // this.subs.add(
        //   dialogRef.afterClosed().subscribe((result: any) => {
        //     if (!result) {
        //       dialogRef.close();
        //       return;
        //     }
        //     Hrm_AbsentService.delete$({ id: item.id }, this.alertActionService)
        //       .pipe(
        //         take(1),
        //         finalize(() => {})
        //       )
        //       .subscribe(() => {
        //         this.getList({});
        //       });
        //   })
        // );
      }
}