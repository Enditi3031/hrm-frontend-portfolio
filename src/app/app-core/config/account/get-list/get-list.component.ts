import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { ComponentAlertDialog } from "../../../../component/alert/alert-dialog/alert-dialog.component";
import { Subscription } from "rxjs";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { MatDialog } from "@angular/material/dialog";
import { ChangePasswordComponent } from "../change-password/change-password.component";
import { ProcessComponent } from "../process/process.component";
import { globals } from "~/common-globals";
import { Admin_AccountService } from "~/services/api/admin/account.service";
import { finalize, take } from "rxjs/operators";
import { Table } from "~/utils/models/table.interface";
import { IAccount } from "~/services/api/admin";
import { IParamGetList } from "~/services/api";
import { ObjectBlockColor } from "~/utils";

@Component({
    selector: "app-personnel-account-get-list",
    templateUrl: "./get-list.component.html",

})
export class GetListComponent implements OnInit {

    constructor(
        public router: Router,
        public globals: globals,
        public dialog: MatDialog,
        private alertActionService: AlertActionService
    ) { }

    loading = true;
    flags = true;
    subs = new Subscription();
    sendParams = {};
    table: Table<IAccount, IParamGetList> = {
        cols: [
            { title: "stt", field: "index", show: true, sort: false },
            { title: "staffCode", field: 'staff_code', show: true, sort: true },
            { title: "accountName", field: 'name', show: true, sort: true },
            { title: "account", field: 'username', show: true, sort: true, },
            { title: "status", field: "block_content", status_key: 'block', type: "status", status_color: ObjectBlockColor, show: true, sort: true },
            { title: "createName", field: 'update_usernm', show: true, sort: true, },
            { title: "createDate", field: 'update_time', type: "datetime", show: true, sort: true, },
            { title: "action", field: "action", type: "action", show: true, sort: true, },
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
    //==========================GET LIST ACCOUNT==========================
    getList = (sendParams: Partial<IParamGetList>) => {
        this.table.params = {
            lastId: sendParams.lastId || this.globals.lastIdDefault,
            keySearch: sendParams.keySearch,
            start_date:sendParams.start_date,
            end_date:sendParams.end_date
        }
        Admin_AccountService.get_list$(this.table.params, this.alertActionService).pipe(take(1), finalize(() => {
            this.loading = false;
        })).subscribe((res) => {
            this.table.data = res.data;
            this.table.total = res.rowTotal;
            this.table.lastId = res.lastId;
        })
    };

    //=========================== PROCESS ===========================
    onProcess(item: Partial<IAccount>) {
        const dialogRef = this.dialog.open(ProcessComponent, {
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
    //=========================== Change Password ===========================
    onChangePassword(item: any = {}) {
        const dialogRef = this.dialog.open(ChangePasswordComponent, {
            width: "350px",
            disableClose: true,
            data: item,
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe((result: any) => {
            if (result == true) {
                this.getList({});
            }
        });
    }
    //============================DELETE ACCOUNT============================
    onOpenPopupConfirmDelete(item: IAccount): void {
        const dialogRef = this.dialog.open(ComponentAlertDialog, {
            data: {
                message: "alertDeleteAccount",
                action: "delete",
                params: {
                    titleMessage: "",
                    name: item.username,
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
                Admin_AccountService.delete$({ id: item.id }, this.alertActionService)
                    .pipe(take(1), finalize(() => { }))
                    .subscribe(() => {
                        this.getList({});
                    })
            })
        );
    }

    onUpdateLock(id: number): void {
        Admin_AccountService.block$({ id: id }, this.alertActionService)
            .pipe(take(1), finalize(() => { }))
            .subscribe(() => {
                this.getList({})
            })
    }
}
