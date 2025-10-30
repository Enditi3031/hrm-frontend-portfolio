import { Component } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { IParamGetList } from "~/services/api";
import { IDevice } from "~/services/api/config";
import { ConfigDeviceService } from "~/services/api/config/config_device.service";
import { Table } from "~/utils/models/table.interface";
import { ConfigDeviceProcess } from "../process/process.component";
import { StatusAbsent, typeAbsent } from "~/utils";

@Component({
    selector:"app-get-list-device",
    templateUrl:"./get-list.component.html"
})
export class ConfigDeviceGetList{
    constructor(
        public global: globals,
        public dialog: MatDialog,
        private alertActionService: AlertActionService
    ){}
      lastIdDefault = 0;
  loading = true;
  flags = true;
  subs = new Subscription();
  sendParams:any = {};
  table: Table<IDevice, IParamGetList> = {
    cols: [
      { title: 'stt', field: 'index', show: true, sort: false },
      { title: 'nameDevice', field: 'name', show: true, sort: true },
      { title: 'IpAddress', field: 'ipadd_device', show: true, sort: true },
      // { title: 'IpAddressHik', field: 'ipadd_hik', show: true, sort: true },
      { title: 'Port', field: 'portno_device', show: true, sort: true },
      { title: 'Serial', field: 'serial_no', show: true, sort: true },
      { title: 'status', field: 'status_device', status_key: 'status_device', type: "statusDevice", status_color: StatusAbsent, show: true, sort: true },
      { title: 'note', field: 'note', show: true, sort: true },
      { title: 'account_name', field: 'account_name', show: true, sort: true },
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
      lastId: sendParams.lastId || this.global.lastIdDefault,
      keySearch: sendParams.keySearch ?? ""
    };
    ConfigDeviceService.get_list$(this.table.params, this.alertActionService)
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
    onProcess(item: Partial<IDevice>) {
            const dialogRef = this.dialog.open(ConfigDeviceProcess, {
                width: "400px",
                disableClose: true,
                data: item,
            });
            dialogRef.afterClosed().pipe(take(1)).subscribe((result: any) => {
                if (result == true) {
                    this.getList({});
                }
            });
        }
    onOpenPopupConfirmDelete(item: IDevice): void {
            const dialogRef = this.dialog.open(ComponentAlertDialog, {
                data: {
                    message: "alertDeleteDevice",
                    action: "delete",
                    params: {
                        titleMessage: "",
                        name: item.name,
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
                    ConfigDeviceService.delete$({ id: item.id }, this.alertActionService)
                        .pipe(take(1), finalize(() => { }))
                        .subscribe(() => {
                            this.getList({});
                        })
                })
            );
        }
}