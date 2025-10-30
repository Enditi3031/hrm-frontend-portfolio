import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { Subscription } from "rxjs";
import { finalize, take, debounceTime } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { GroupPermissionService } from "~/services/api/permission/group/group.service";
import { IGetListGroup } from "~/services/api/permission/group/group.key.interface";
import { IParamGetListGroup } from "~/services/api/permission/group/group.params.interface";
import { Table } from "~/utils/models/table.interface";

@Component({
  selector: "app-get-list-permission-groups",
  templateUrl: "./get-list-group.component.html",
  styleUrls: ["./get-list-group.component.scss"],
})
export class GetListGroupComponent implements OnInit, OnDestroy {
  public dataList: any = [];
  public loading: boolean = true;
  public flags: boolean = true;
  @Output("filter") filter = new EventEmitter<number>();
  @Input() type: number = 0;
  public table: Table<IGetListGroup, IParamGetListGroup> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "code",
        field: "code",
        show: true,
        sort: true,
      },
      {
        title: "name",
        field: "name",
        show: true,
        sort: true,
      },
      {
        title: "updateName",
        field: "create_name",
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
  getList = (sendParams: any = {}) => {
    this.table.params = {
      last_id: sendParams.lastId || this.globals.lastIdDefault,
      key_search: sendParams.code || "",
    };

    GroupPermissionService.get_list$(this.table.params, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.table.data = res.data;
        if (res.data.length > 0) {
          this.onCheckItem(res.data[0]["id"]);
        }
        this.table.lastId = res.lastId;
        this.table.total = res.rowTotal;
      });
  };
}
