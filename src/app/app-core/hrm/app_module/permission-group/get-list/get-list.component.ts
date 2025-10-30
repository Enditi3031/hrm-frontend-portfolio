import { Component, OnDestroy, OnInit, Output, EventEmitter } from "@angular/core";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { ComponentAlertDialog } from '~/component/alert/alert-dialog/alert-dialog.component';
import { ProcessComponent } from '../process/process.component';
import { finalize, take } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { Admin_PermissionGroupService, IPermissionGroup } from "~/services/api/admin";

@Component({
    selector: "app-get-list-permission-group",
    templateUrl: "./get-list.component.html",
})
export class GetListComponent implements OnInit, OnDestroy {

    public dataList: IPermissionGroup[] = []
    public total = 0
    public lastId = 0
    public loading = true;
    public flags = true;
    @Output() filter = new EventEmitter<number>();
    constructor(
        public router: Router,
        public dialog: MatDialog,
        private alertActionService: AlertActionService,
    ) { }

    ngOnInit(): void { this.getList(); }
    ngOnDestroy(): void { }
    public check = 0
    onCheckItem(id: number) {
        this.check = +id;
        this.filter.emit(+id);
    }

    /* =========================== GET LIST =========================== */

    getList = (sendParams: any = {}) => {
        sendParams = {
            lastId: sendParams.lastId || 9999999999999,
            keys_search: '%',
        }
        Admin_PermissionGroupService.get_list$(sendParams, this.alertActionService)
            .pipe(take(1), finalize(() => this.loading = false))
            .subscribe((res) => {
                this.dataList = res.data;
                this.total = res.rowTotal;
                this.lastId = res.lastId;
                if (this.dataList.length && !this.check) this.onCheckItem(this.dataList[0].id);
            })
    }

    /* =========================== DELETE =========================== */

    onDelete(item: IPermissionGroup) {
        const dialogRef = this.dialog.open(ComponentAlertDialog, {
            width: "450px",
            data: {
                message: 'alertDelete',
                action: 'delete',
                params: {
                    titleMessage: 'class',
                    name: item.name
                },
                icon: 'question_mark'
            }
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
            if (result && result == true) {
                Admin_PermissionGroupService.delete$({ id: +item.id }, this.alertActionService)
                    .pipe(take(1), finalize(() => this.loading = false))
                    .subscribe((res) => {
                        this.getList()
                    })
            }
        });
    }


    /* =========================== UPDATE =========================== */

    onProcess(item?: IPermissionGroup) {
        const dialogRef = this.dialog.open(ProcessComponent, {
            width: "350px",
            disableClose: true,
            data: { id: item?.id || 0 },
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
            if (result == true) {
                this.getList();
            }
        });
    }
}