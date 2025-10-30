import { Component, OnInit, OnDestroy } from "@angular/core";  // Thêm OnInit, OnDestroy để implement
import {
  debounceTime,
  distinctUntilChanged,
  finalize,
  take,
} from "rxjs/operators";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IHrmAbsent } from "~/services/api/hrm";
import { IParamGetList } from "~/services/api";
import { Subject, Subscription } from "rxjs";
import { AlertActionService } from "~/component/alert";
import { globals } from "~/common-globals";
import { MatDialog } from "@angular/material/dialog";
import { Table } from "~/utils/models/table.interface";
import { StatusAbsent, ViewStatus } from "~/utils";
import { Hrm_AbsentService } from "~/services/api/hrm/absent.service";
import { FormControl } from "@angular/forms";
import * as moment from "moment";
import { ProcessConfirmLeave } from "../process/process.component";
import { ProcessConfirmRejectLeave } from "../process-reject/process-reject.component";
import { MatCardModule } from "@angular/material/card";

@Component({
  selector: "app-get-list-confirm-hrm-absent",
  templateUrl: "./get-list.component.html",
})
export class GetListConfrimLeaveComponent implements OnInit, OnDestroy {  // Implement OnInit, OnDestroy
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

  public dataList = ViewStatus;
  date_start = new FormControl(moment().format("YYYYMMDD"));
  date_end = new FormControl(moment().format("YYYYMMDD"));
  
  // Thêm: Lưu status hiện tại để dễ merge
  private currentStatus: string = "all";  // Default "all"

  table: Table<IHrmAbsent, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "staffName", field: "hrm_staff_name", show: true, sort: true },
      { title: "department", field: "department_name", show: true, sort: true },
      { title: "position", field: "position_name", show: true, sort: true },
      { title: "absent", field: "name_config_absent", show: true, sort: true },
      {
        title: "day_absent",
        field: "day_absent",
        type: "number",
        show: true,
        sort: true,
      },
      {
        title: "datestart_off",
        field: "datestart_off",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "status",
        field: "status_name",
        type: "status",
        status_key: "status_id",
        status_color: StatusAbsent,
        show: true,
        sort: true,
      },
      { title: "note_defuse", field: "note_defuse", show: true, sort: true },
      {
        title: "createDate",
        field: "createDate",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "dateUpdate",
        field: "updateDate",
        type: "date",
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
    // Thêm: Khởi tạo params mặc định với status="all"
    this.table.params = {
      lastId: this.globals.lastIdDefault,
      keySearch: "",
      start_date: this.date_start.value ?? "",
      end_date: this.date_end.value ?? "",
      status: "all",  // Default "all" thay vì "0"
    };
    this.currentStatus = "all";  // Sync currentStatus

    this.getList({});  // Gọi với params đầy đủ
    this.subs.add(
      this.searchSubject
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe((value) => {
          this.getList({ keySearch: value });  // Sẽ merge status tự động
        })
    );
    this.subs.add(
      this.date_start.valueChanges
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe((value) => {
          // Sửa: Truyền status hiện tại để tránh override
          this.getList({ 
            start_date: value, 
            status: this.currentStatus  // Giữ nguyên status đã chọn
          });
        })
    );

    // Sửa: Tương tự cho date_end
    this.subs.add(
      this.date_end.valueChanges
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe((value) => {
          this.getList({ 
            end_date: value, 
            status: this.currentStatus  // Giữ nguyên status đã chọn
          });
        })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  //==========================GET LIST CONFIG BANK==========================
  getList = (sendParams: Partial<IParamGetList>) => {
   
    const mergedParams = {
      ...this.table.params, 
      ...sendParams,  
      lastId: sendParams.lastId || this.globals.lastIdDefault,  
      keySearch: sendParams.keySearch ?? this.table.params.keySearch ?? "",  
      start_date: sendParams.start_date ?? this.date_start.value ?? "",  
      end_date: sendParams.end_date ?? this.date_end.value ?? "",
      status: sendParams.status ?? this.currentStatus ?? "all",  
     
    };


    this.table.params = mergedParams;  // Update params

    Hrm_AbsentService.get_list$(this.table.params, this.alertActionService)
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
  onProcess(item: Partial<IHrmAbsent>) {
    const dialogRef = this.dialog.open(ProcessConfirmLeave, {
      width: "450px",
      disableClose: true,
      data: item,
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result: any) => {
        if (result == true) {
          this.getList({});  // Gọi với {} → giữ nguyên tất cả filter hiện tại
        }
      });
  }

  onOpenPopupConfirmDelete(item: IHrmAbsent): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "",
          name: item.hrm_staff_name,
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
        Hrm_AbsentService.delete$({ id: item.id }, this.alertActionService)
          .pipe(
            take(1),
            finalize(() => {})
          )
          .subscribe(() => {
            this.getList({});  // Giữ nguyên filter
          });
      })
    );
  }

  //=========================== FILTER STATUS ===========================
  onReject(item: IHrmAbsent) {
    const dialogRef = this.dialog.open(ProcessConfirmRejectLeave, {
      width: "450px",
      disableClose: true,
      data: item,
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result: any) => {
        if (result == true) {
          this.getList({});  // Giữ nguyên filter
        }
      });
  }

  onAgree(item: IHrmAbsent) {
    this.subs.add(
      Hrm_AbsentService.update$(
        {
          id: item.id,
          config_absent_id: item.id_config_absent,
          note: item.note,
          day_absent: +item.day_absent,
          hrm_staff_id: item.hrm_staff_id,
          status: "1",
          note_refuse: item.note_defuse,
          datestart_off: item.datestart_off,
          type_absent: item.type_absent,
        },
        this.alertActionService
      )
        .pipe(
          take(1),
          finalize(() => {})
        )
        .subscribe(() => {
          this.getList({});  // Giữ nguyên filter
        })
    );
  }

  keyUpEventFilter(event: KeyboardEvent) {
    const target = event.target as HTMLInputElement;
    const value = target.value.trim();
    this.table.valueSearch = value; // lưu lại để binding ra input
    this.getList({ keySearch: value }); // Sẽ merge status tự động
  }

  onSearch(event: KeyboardEvent) {
    const target = event.target as HTMLInputElement;
    this.searchSubject.next(target.value.trim());
  }

  ////////////////////////// CHANGE VIEW STATUS //////////////////////////
  private statusMap: Record<string, number | string> = {
    all: "all",
    waiting: "0",
    approved: "1",
    rejected: "2",
  };

  changeViewStatus(event: any) {
    const selectedStatus = typeof event === "string" ? event : event?.id;

    const mappedStatus = this.statusMap[selectedStatus] ?? "all";

    // Cập nhật currentStatus để dùng cho merge sau
    this.currentStatus = String(mappedStatus);

    this.table.params = {
      ...this.table.params,
      status: String(mappedStatus),
    };

    this.getList({ status: this.table.params.status });  // Gọi với status mới
  }
}

