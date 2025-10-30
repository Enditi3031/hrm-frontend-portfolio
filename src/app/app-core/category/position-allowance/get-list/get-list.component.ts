import { Component, EventEmitter, Input, Output } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IParamGetList } from "~/services/api";
import { IPositionAllowance } from "~/services/api/category/position-allowance.interface";
import { PositionAllowance_Service } from "~/services/api/category/position-allowance.service";
import { Table } from "~/utils/models/table.interface";
import { Config_PositionAllowanceProcess } from "../process/process";
import { Hrm_PositionService } from "~/services/api/hrm/position.service";
import { IPosition } from "~/services/api/hrm";

@Component({
  selector: "app-config-position-allowance-get-list",
  templateUrl: "./get-list.component.html",
})
export class Config_PositionAllowanceGetListComponent {
  public dataList: IPosition[] = [];
  public loading: boolean = true;
  public flags: boolean = true;

  @Output("filter") filter = new EventEmitter<number>();
  @Input() type: number = 0;

  public check: number = 0;

  public table: Table<IPosition, IParamGetList> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      { title: "code", field: "code", show: true, sort: true },
      { title: "namePosition", field: "name", show: true, sort: true },
      { title: "action", field: "action", show: true, sort: false },
    ],
    lastId: this.globals.lastIdDefault,
    data: [],
    total: 0,
  };

  private subs = new Subscription();
  sendParams: any = {};

  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}

  ngOnInit(): void {
    this.getList({});
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  onCheckItem(id: number) {
    this.check = +id;
    this.filter.emit(+id);
  }

  /* =========================== GET LIST =========================== */
  getList = (sendParams: Partial<IParamGetList>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
    };
    Hrm_PositionService.get_list$(this.table.params, this.alertActionService)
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

  /* =========================== DELETE =========================== */
  onDelete(item: IPositionAllowance) {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      width: "450px",
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "position",
          position_name: item.position_name,
        },
        icon: "question_mark",
      },
    });
    this.subs.add(
      dialogRef.afterClosed().subscribe((result) => {
        if (result && result === true) {
          this.postDelete(item.id);
        }
      })
    );
  }

  postDelete = (id: number) => {
    PositionAllowance_Service.delete$({ id: id }, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe(() => {
        this.getList({});
      });
  };
}
