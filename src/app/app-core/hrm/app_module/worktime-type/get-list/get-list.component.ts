import { Component, OnDestroy, OnInit, Output, EventEmitter } from "@angular/core";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';
import { ComponentAlertDialog } from '~/component/alert/alert-dialog/alert-dialog.component';
import { ProcessComponent } from '../process/process.component';
import { globals } from "~/common-globals";
import { Hrm_WorktimeTypeService, IWorktimeType } from "~/services/api/hrm";
import { finalize, take } from "rxjs/operators";

@Component({
    selector: "app-get-list-worktime-type",
    templateUrl: "./get-list.component.html",
})
export class GetListComponent implements OnInit, OnDestroy {
    constructor(
        public router: Router,
        public globals: globals,
        public dialog: MatDialog,
        private alertActionService: AlertActionService,
    ) { }
    dataList: IWorktimeType[] = []
    loading = true;
    @Output() filter = new EventEmitter<number>();
    ngOnInit(): void { this.getList(); }
    ngOnDestroy(): void { }
    check: number = 0
    onCheckItem(id: number): void {
        this.check = +id;
        this.filter.emit(+id);
    }
    /* =========================== GET LIST =========================== */
    getList = () => {
        Hrm_WorktimeTypeService.get_list$({ lastId: this.globals.lastIdDefault, key_search: '' }, this.alertActionService).pipe(take(1), finalize(() => {
            this.loading = false;
        })).subscribe((data) => {
            this.dataList = data.data;
            if (this.dataList.length && !this.check) this.onCheckItem(this.dataList[0].id);
        })
    }
    /* =========================== DELETE =========================== */
    onDelete(item: IWorktimeType) {
        const dialogRef = this.dialog.open(ComponentAlertDialog, {
            width: "450px",
            data: {
                message: 'alertDelete',
                action: 'delete',
                params: {
                    titleMessage: 'worktime-type',
                    name: item.name
                },
                icon: 'question_mark'
            }
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
            if (result && result == true) {
                Hrm_WorktimeTypeService.delete$({ id: item.id }, this.alertActionService).pipe(take(1), finalize(() => {
                    this.loading = false;
                })).subscribe(() => {
                    this.getList();
                })
            }
        });
    }
    /* =========================== UPDATE =========================== */
    onProcess(item: Partial<IWorktimeType>) {
        const dialogRef = this.dialog.open(ProcessComponent, {
            width: "350px",
            disableClose: true,
            data: item,
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
            if (result == true) {
                this.getList();
            }
        });
    }
}