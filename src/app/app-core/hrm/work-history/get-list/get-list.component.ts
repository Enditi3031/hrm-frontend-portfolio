import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subject, Subscription } from "rxjs";
import {
  debounceTime,
  distinctUntilChanged,
  finalize,
  take,
} from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IParamGetList } from "~/services/api";
import { IWorkHistory } from "~/services/api/hrm";
import { Work_HistoryService } from "~/services/api/hrm/work_history.service";
import { Table } from "~/utils/models/table.interface";
import { WorkHistoryProcess } from "../process/process.component";
import { FormControl } from "@angular/forms";
import * as moment from "moment";

@Component({
  selector: "app-get-list-work-history",
  templateUrl: "./get-list.component.html",
})
export class WorkHistoryGetList {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  private searchSubject = new Subject<string>();
  selectedStatuses: number[] = [];
  lastIdDefault = 0;
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams: any = {};
  date_start = new FormControl(
      moment().subtract(6, "months").format("YYYYMMDD")
    );
 date_end = new FormControl(moment().format("YYYYMMDD"));
  table: Table<IWorkHistory, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "staffName", field: "staff_name", show: true, sort: true },
      { title: "department", field: "department_name", show: true, sort: true },
      { title: "position", field: "position_name", show: true, sort: true },
      {
        title: "start_date",
        field: "start_date",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "endDate",
        field: "end_date",
        type: "date",
        show: true,
        sort: true,
      },
    { title: "note", field: "note", show: true, sort: true },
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
    
    this.subs.add(
      this.searchSubject
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe((value) => {
          this.getList({ keySearch: value });
        })
    );
    // Lắng nghe thay đổi start_date
  this.subs.add(
    this.date_start.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((value) => {
        this.getList({ start_date: value });
      })
  );

  // Lắng nghe thay đổi end_date
  this.subs.add(
    this.date_end.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((value) => {
        this.getList({ end_date: value });
      })
  );

  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
  //==========================GET LIST CONFIG BANK==========================
  getList = (sendParams: Partial<IParamGetList>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date:this.date_start.value ?? "",
      end_date: this.date_end.value ?? "",
    };
    Work_HistoryService.get_list$(this.table.params, this.alertActionService)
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
  onProcess(item: Partial<IWorkHistory>) {
    const dialogRef = this.dialog.open(WorkHistoryProcess, {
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
  onOpenPopupConfirmDelete(item: IWorkHistory): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "",
          name: item.staff_name,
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
        Work_HistoryService.delete$({ id: item.id }, this.alertActionService)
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
  keyUpEventFilter(event: KeyboardEvent) {
    const target = event.target as HTMLInputElement;
    const value = target.value.trim();
    this.table.valueSearch = value; // lưu lại để binding ra input
    this.getList({ keySearch: value }); // gọi lại API
  }
  onSearch(event: KeyboardEvent) {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value.trim());
  }
}
