import { da } from "date-fns/locale";
import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetList } from "~/services/api";
import { IHrmPromotionHistory } from "~/services/api/hrm";
import { Table } from "~/utils/models/table.interface";
import { Hrm_PromoHistoryService } from "~/services/api/hrm/promo_history.service";
import { finalize, take } from "rxjs/operators";
import { ProcessPromoHistory } from "../process/process.component";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";

@Component({
  selector: "app-get-list-promo-history",
  templateUrl: "./get-list.component.html",
})
export class GetListPromoHistoryComponent {
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  lastIdDefault = 0;
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams: any = {};
  table: Table<IHrmPromotionHistory, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "code", field: "hrm_staff_code", show: true, sort: true },
      { title: "name", field: "hrm_staff_name", show: true, sort: true },
      { title: "department", field: "department_name", show: true, sort: true },
      { title: "position", field: "position_name", show: true, sort: true },
      { title: "oldPosition", field: "old_position", show: true, sort: true },
      { title: "newPosition", field: "new_position", show: true, sort: true },
      {
        title: "date",
        field: "promotion_date",
        type: "date",
        show: true,
        sort: true,
      },
      {
        title: "promotionType",
        field: "promotion_type",
        show: true,
        sort: true,
      },
      { title: "note", field: "note", show: true, sort: true },
      {
        title: "updateTime",
        field: "update_time",
        type: "date",
        show: true,
        sort: true,
      },
      { title: "action", field: "action", show: true, sort: false },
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

  //==========================GET LIST PROMOTION BANK==========================
  getList = (sendParams: Partial<IParamGetList>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
    };
    Hrm_PromoHistoryService.get_list$(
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
        this.table.lastId = res.lastId;
        this.table.total = res.rowTotal ?? 0;
      });
  };

  //========================== PROCESS ==========================
  onProcess(item: Partial<IHrmPromotionHistory>) {
    const dialogRef = this.dialog.open(ProcessPromoHistory, {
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

  onOpenPopupConfirmDelete(item: IHrmPromotionHistory) {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "",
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
        Hrm_PromoHistoryService.delete$(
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
  //=========================== FILTER STATUS ===========================
  onStatusFilterChange() {
    this.getList({});
  }
}
