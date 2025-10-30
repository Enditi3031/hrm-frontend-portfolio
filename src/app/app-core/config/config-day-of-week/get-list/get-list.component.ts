import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import * as moment from "moment";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IParamGetList } from "~/services/api";
import { IDayOffWeek } from "~/services/api/config";
import { DayofWeek_Service } from "~/services/api/config/config-calendar/day-of-week.service";
import { Table } from "~/utils/models/table.interface";
import { ProcessDayOffWeek } from "../process/process.component";

@Component({
    selector:"app-get-list-day-off-week",
    templateUrl:"./get-list.component.html"
})
export class ConfigDayoffWeekGetList{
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
          table: Table<IDayOffWeek, IParamGetList> = {
            cols: [
              { title: 'stt', field: 'index', show: true, sort: false },
              { title: 'day_week', field: 'day_of_week',type:'dayoffweek', show: true, sort: false },
              { title: 'hours_off', field: 'hours_off', show: true, sort: false },
              { title: 'start_date', field: 'start_date', type:'date',show: true, sort: false },
              { title: 'endDate', field: 'end_date',type:'date', show: true, sort: false },
              { title: 'note', field: 'note', show: true, sort: false },
              { title: 'colors', field: 'colors', type:'color', color_key:'colors', show: true, sort: false },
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
            console.log(moment().isoWeek())
            DayofWeek_Service.get_list$(this.table.params, this.alertActionService)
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
          onProcess(item: Partial<IDayOffWeek>) {
                  const dialogRef = this.dialog.open(ProcessDayOffWeek, {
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
          onOpenPopupConfirmDelete(item: IDayOffWeek): void {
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
                          DayofWeek_Service.delete$({ id: item.id }, this.alertActionService)
                              .pipe(take(1), finalize(() => { }))
                              .subscribe(() => {
                                  this.getList({});
                              })
                      })
                  );
              }
}