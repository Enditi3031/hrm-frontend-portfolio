import { Component, OnDestroy, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";

import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';
import { globals } from "~/common-globals";
import { Config_ConfigSmtpService } from "~/services/api/config/config_smtp.service";
import { finalize, take } from "rxjs/operators";

@Component({
    selector: "app-transport-costs-get-list",
    templateUrl: "./get-list.component.html",
})
export class GetListComponent implements OnInit, OnDestroy {
    public dataList: any = []
    public loading = true;
    constructor(
        public router: Router,
        public globals: globals,
        public dialog: MatDialog,
        private alertActionService: AlertActionService
    ) { }
    ngOnInit(): void { this.getList(); }
    ngOnDestroy(): void { }
    /* =========================== GET LIST =========================== */

    getList = (sendParams: any = {}) => {
        sendParams = {
            lastId: sendParams.lastId || 9999999999999,
        }
        Config_ConfigSmtpService.get_list$(sendParams, this.alertActionService)
            .pipe(take(1), finalize(() => {
                this.loading = false;
            }))
            .subscribe((res) => {
                this.dataList = res.data
            })
    }
    /* =========================== DELETE =========================== */
}