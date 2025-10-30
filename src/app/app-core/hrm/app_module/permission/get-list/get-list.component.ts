import { Component, OnDestroy, OnInit, Output, EventEmitter } from "@angular/core";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { ComponentAlertDialog } from '~/component/alert/alert-dialog/alert-dialog.component';
import { ProcessComponent } from '../process/process.component';
import { finalize, take } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { routerList } from "~/app-core/router";

@Component({
    selector: "app-get-list-permission",
    templateUrl: "./get-list.component.html",
})
export class GetListComponent implements OnInit, OnDestroy {
    constructor(
        public router: Router,
        public dialog: MatDialog,
        private alertActionService: AlertActionService,
    ) { }

    ngOnInit(): void { this.getList(); }
    ngOnDestroy(): void { }
    public keyModule = ''
    public screen: any[] = []
    readonly module: any = routerList.map((item) => { return { icon: item.icon, title: item.title, data: item.data, key: item.key } });
    /* =========================== GET LIST =========================== */
    getList = (sendParams: any = {}) => {
        sendParams = {
            lastId: sendParams.lastId || 9999999999999,
            keys_search: '%',
        }
        // Admin_PermissionGroupService.get_list$(sendParams, this.alertActionService)
        //     .pipe(take(1), finalize(() => this.loading = false))
        //     .subscribe((res) => {
        //         this.dataList = res.data;
        //         this.total = res.rowTotal;
        //         this.lastId = res.lastId;
        //         if (this.dataList.length && !this.check) this.onCheckItem(this.dataList[0].id);
        //     })
    }
    onChangeModule = (item) => {
        this.keyModule = item.key
        this.screen = item.data
    }
    /* =========================== DELETE =========================== */


    /* =========================== UPDATE =========================== */
}