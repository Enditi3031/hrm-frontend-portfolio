import { Component, EventEmitter, Input, Output } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IParamGetList } from "~/services/api";
import { Hrm_StaffService, IDependents, IStaff } from "~/services/api/hrm";
import { Table } from "~/utils/models/table.interface";
import { ProcessComponent } from "../../staff/process/process.component";

@Component({
    selector:'app-hrm-dependent-get-list',
    templateUrl:"./get-list.component.html"
})
export class Hrm_DependentGetList{
     public dataList: any = [];
      public loading: boolean = true;
      public flags: boolean = true;
    //   readonly keys = keys;
    //   readonly title: any = title;
      @Output("filter") filter = new EventEmitter<number>();
      @Input() type: number = 0;
      public table: Table<IStaff, IParamGetList> = {
        cols: [
          { title: "stt", field: "index", show: true, sort: false },
          {
            title: 'code',
            field: "code",
            show: true,
            sort: true,
          },
          {
            title: 'name',
            field: "name",
            show: true,
            sort: true,
          },
          {
            title: "updateName",
            field: "updateName",
            show: true,
            sort: true,
          },
          { title: "action", field: "action", show: true, sort: false },
        ],
        lastId: this.globals.lastIdDefault,
        data: [],
        total: 0,
      };
      constructor(
        public router: Router,
        public globals: globals,
        public dialog: MatDialog,
        private serviceAlert: AlertActionService
      ) {}
    
      private subs = new Subscription();
      sendParams = {};
    
      ngOnInit(): void {
        console.log("data", this.table.data)
        this.getList({});
      }
    
      ngOnDestroy(): void {
        this.subs.unsubscribe();
      }
    
      public check: number = 0;
      onCheckItem(id: number) {
        console.log(id);
        this.check = +id;
        this.filter.emit(+id);
      }
    
      /* =========================== GET LIST =========================== */
      // region getlist
        getList = (sendParams: Partial<IParamGetList>) => {
             this.table.params = {
                 lastId: sendParams.lastId || 999999999999999999,
                 keySearch: sendParams.keySearch,
                 start_date:sendParams.start_date,
                 end_date:sendParams.end_date
             };
             Hrm_StaffService.get_list$(this.table.params, this.serviceAlert)
                 .pipe(take(1), finalize(() => {
                     this.loading = false;
                 })).subscribe((res) => {
                     this.table.data = res.data;
                     this.table.total = res.rowTotal;
                     this.table.lastId = res.lastId;
                 })
         };
    
      /* =========================== DELETE =========================== */
    
      onDelete(item: any, index: any) {
        let dialogRef = this.dialog.open(ComponentAlertDialog, {
          width: "450px",
          data: {
            message: "alertDelete",
            action: "delete",
            params: {
              titleMessage: "position",
              name: item.name,
            },
            icon: "question_mark",
          },
        });
        dialogRef.afterClosed().subscribe((result) => {
          if (result && result == true) {
            this.postDelete(item["id"], index);
          }
        });
      }
    
      postDelete = (id: number, index: any) => {
        Hrm_StaffService.delete$({ id: id }, this.serviceAlert)
          .pipe(
            take(1),
            finalize(() => {
              this.loading = false;
            })
          )
          .subscribe((res) => {
            this.getList({});
          });
      };
    
      onProcess(item: any = {}) {
        let dialogRef = this.dialog.open(ProcessComponent, {
          width: "350px",
          disableClose: true,
          data: item,
        });
        dialogRef.afterClosed().subscribe((result) => {
          if (result == true) {
            this.getList({});
          }
        });
      }
}