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
import { IO, keys, serviceList, title } from "../config-screen.enum";
import { ProcessConfigScreenComponent } from "../process/process.component";
import { GroupPermissionService } from "~/services/api/permission/group/group.service";
import { Table } from "~/utils/models/table.interface";
import { IConfigScreen, IGetListConfigScreen, IParamGetListConfigScreen } from "~/services/api/config/config-screen/config_screen.interface";
import { Config_Screen_Service } from "~/services/api/config/config-screen/config_screen.service";

@Component({
  selector: "app-get-list-permission-groups",
  templateUrl: "./get-list.component.html",
  styleUrls: ["./get-list.component.scss"],
})
export class GetListHrmComponent implements OnInit, OnDestroy {
  public dataList: any = [];
  public loading: boolean = true;
  public flags: boolean = true;
  readonly keys = keys;
  readonly title: any = title;
  @Output("filter") filter = new EventEmitter<number>();
  @Input() type: number = 0;
  public table: Table<IConfigScreen, IParamGetListConfigScreen> = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: title.code,
        field: "code",
        show: true,
        sort: true,
      },
      {
        title: title.name,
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
  // // region getlist
  // getList = (sendParams: any = {}) => {
  //   this.table.params = {
  //     last_id: sendParams.lastId || this.globals.lastIdDefault,
  //     key_search: sendParams.code || "",
  //   };

  //   GroupPermissionService.get_list$(this.table.params, this.serviceAlert)
  //     .pipe(
  //       take(1),
  //       finalize(() => {
  //         this.loading = false;
  //       })
  //     )
  //     .subscribe((res) => {
  //       this.table.data = res.data;
  //       this.table.lastId = res.lastId;
  //       this.table.total = res.rowTotal;
  //     });
  // };

  getList = (sendParams: any = {}) => {
    this.table.params = {
      lastId: (sendParams.lastId ?? this.globals.lastIdDefault).toString(),
      keySearch: sendParams.code || "",
    };

    Config_Screen_Service.get_list$(this.table.params, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.table.data = res.data;
        this.table.lastId = res.lastId;
        this.table.total = res.rowTotal;
      });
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
          name: item["name"],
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
    Config_Screen_Service.delete$({ id: id }, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.getList();
      });
  };

  onProcess(item: any = {}) {
    let dialogRef = this.dialog.open(ProcessConfigScreenComponent, {
      width: "350px",
      disableClose: true,
      data: item,
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result == true) {
        this.getList();
      }
    });
  }
}
