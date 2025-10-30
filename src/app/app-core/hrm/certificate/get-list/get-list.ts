import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatTableDataSource } from "@angular/material/table";
import { Router } from "@angular/router";
import * as moment from "moment";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";

import { Table } from "~/utils/models/table.interface";

import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";

import { ICertificate } from "~/services/api/hrm";
import { Hrm_CertificateService } from "~/services/api/hrm/certificate.service";
import { ProcessCertificateComponent } from "../process/process.component";

@Component({
  selector: "app-certificate",
  templateUrl: "./get-list.html",
})
export class CertificateGetListComponent implements OnInit {
  viewDate: Date = new Date();
  view: string = "month";

  isLoading = false;

  dateFilter: any;
  moment = moment;

  // Thêm biến để track việc hiển thị tháng
  isShowingAll: boolean = true;
  currentMonth: string = "";

  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}

  loading = false;
  flags = true;
  subs = new Subscription();
  sendParams = {};
  dataSource = new MatTableDataSource<ICertificate>([]);
  table: Table<ICertificate, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "staffName",
        field: "staff_name",

        show: true,
        sort: true,
      },
      {
        title: "staffCode",
        field: "staff_code",

        show: true,
        sort: true,
      },
      {
        title: "namePosition",
        field: "position_name",
        show: true,
        sort: false,
      },
      {
        title: "nameDepartment",
        field: "department_name",

        show: true,
        sort: true,
      },

      {
        title: "certificateName",
        field: "certificate_name",
        show: true,
        sort: true,
      },
      {
        title: "issuer",
        field: "issuer",

        show: true,
        sort: true,
      },
      { title: "note", field: "note", show: true, sort: true },

      // {
      //   title: "createdAt",
      //   field: "created_at",
      //   type: "datetime",
      //   show: true,
      //   sort: false,
      // },

      {
        title: "dateUpdate",
        field: "updated_at",
        type: "datetime",
        show: true,
        sort: false,
      },

      {
        title: "action",
        field: "action",
        type: "action",
        show: true,
        sort: false,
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
    Hrm_CertificateService.get_list$(this.table.params, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.table.data = res.data;
        this.dataSource.data = res.data;
        this.table.total = res.rowTotal;
        this.table.lastId = res.lastId;
      });
  };

  onProcess(item: Partial<ICertificate>) {
    const dialogRef = this.dialog.open(ProcessCertificateComponent, {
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

  onOpenPopupConfirmDelete(item: ICertificate): void {
    // Logic xóa
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDeleteCertificate",
        action: "delete",
        params: {
          titleMessage: "",
          staff_name: item.staff_name,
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
        Hrm_CertificateService.delete$({ id: item.id }, this.alertActionService)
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
