import { Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { ComponentAlertDialog } from "../../../../component/alert/alert-dialog/alert-dialog.component";
import { Subscription } from "rxjs";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { MatDialog } from "@angular/material/dialog";
import { ProcessComponent } from "../process/process.component";
import { globals } from "~/common-globals";
import { Table } from "~/utils/models/table.interface";
import { Hrm_NumberYearService, INumberYear } from "~/services/api/hrm";
import { finalize, take } from "rxjs/operators";
import { CompanyName } from "~/utils";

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
    ) {
        this.getList();
    }
    private subs = new Subscription();
    loading = true;
    loadingBtn = false;
    table: Table<INumberYear, any> = {
        cols: [
            { title: "stt", field: "index", show: true, sort: false },
            { title: "code", field: "code", show: true, sort: true },
            { title: "name", field: "name", show: true, sort: true },
            { title: "coefficientWorking", field: "coefficient", type:'number', show: true, sort: true, },
            { title: "effective_date", field: "effective_date", show: true, sort: true, type: "date" },
            { title: 'updateName', field: "update_usernm", show: true, sort: true },
            { title: 'dateUpdate', field: "update_time", type: "datetime", show: true, sort: true, },
            { title: "action", field: "action", show: true, sort: false },
        ],
        data: [],
        total: 0,
        lastId: 0,
        valueSearch: "",
        params: {}
    };
    ngOnInit(): void { }
    ngOnDestroy(): void {
        this.subs.unsubscribe();
    }
    //==========================GET LIST ACCOUNT==========================
    getList = (sendParams: any = {}) => {
        this.table.params = {
            lastId: sendParams.lastId || 0,
            key_search: sendParams.code ? `%${sendParams.code}%` : "%",
        };
        Hrm_NumberYearService.get_list$(this.table.params, this.alertActionService)
            .pipe(take(1), finalize(() => this.loading = false))
            .subscribe((res) => {
                this.table.data = res.data;
                this.table.total = res.rowTotal;
                this.table.lastId = res.lastId;
            })
    };
    //=========================== PROCESS ===========================
    onProcess(item: any = {}) {
        const dialogRef = this.dialog.open(ProcessComponent, {
            width: "400px",
            disableClose: true,
            data: item,
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe((result: any) => {
            if (result == true) {
                this.getList();
            }
        });
    }
    //============================DELETE ACCOUNT============================
    onDelete(item: any): void {
        const dialogRef = this.dialog.open(ComponentAlertDialog, {
            data: {
                message: "alertDeleteAccount",
                action: "delete",
                params: {},
                icon: "question_mark",
            },
        });
        this.subs.add(
            dialogRef.afterClosed().pipe(take(1)).subscribe((result: any) => {
                if (result == true) {
                    // Hrm_NumberYearService.$(this.table.params, this.alertActionService)
                    // .pipe(take(1), finalize(() => this.loading = false))
                    // .subscribe((res) => {
                    //     this.table.data = res.data;
                    //     this.table.total = res.rowTotal;
                    //     this.table.lastId = res.lastId;
                    // })
                }
            })
        );
    }
}
