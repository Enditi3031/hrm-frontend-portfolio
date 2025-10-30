import { Component, OnDestroy, OnInit, Output, EventEmitter } from "@angular/core";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';
import { ComponentAlertDialog } from '~/component/alert/alert-dialog/alert-dialog.component';
import { ProcessComponent } from '../process/process.component';
import { globals } from "~/common-globals";
import { IPosition } from "~/services/api/hrm";
import { Hrm_PositionService } from "~/services/api/hrm/position.service";
import { finalize, take } from "rxjs/operators";

@Component({
    selector: "app-get-list-position",
    templateUrl: "./get-list.component.html",
})
export class GetListComponent implements OnInit, OnDestroy {

    constructor(
        public router: Router,
        public globals: globals,
        public dialog: MatDialog,
        private alertActionService: AlertActionService,
    ) { }


    dataList: IPosition[] = []
    loading = true;
    @Output() filter = new EventEmitter<number>();

    ngOnInit(): void { this.getList(); }

    ngOnDestroy(): void { }

    check = 0
    onCheckItem(id: number) {
        this.check = +id;
        this.filter.emit(+id);
    }

    /* =========================== GET LIST =========================== */

    getList = () => {
        Hrm_PositionService.get_list$({ lastId: this.globals.lastIdDefault, key_search: '' }, this.alertActionService).pipe(take(1), finalize(() => {
            this.loading = false;
        })).subscribe((data) => {
            this.dataList = data.data;
            if (this.dataList.length && !this.check) this.onCheckItem(this.dataList[0].id);
        })
    }

    /* =========================== DELETE =========================== */

    onDelete(item: IPosition) {
        const dialogRef = this.dialog.open(ComponentAlertDialog, {
            width: "450px",
            data: {
                message: 'alertDelete',
                action: 'delete',
                params: {
                    titleMessage: 'position',
                    name: item.name
                },
                icon: 'question_mark'
            }
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
            if (result && result == true) {
                this.postDelete(item.id);
            }
        });
    }

    postDelete = (id: number) => {
        Hrm_PositionService.delete$({id:id}, this.alertActionService).pipe(take(1), finalize(()=>{
            this.loading = false;
        })).subscribe(()=>{
            this.getList();
        })
    }

    /* =========================== UPDATE =========================== */

    onProcess(item: Partial<IPosition>) {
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