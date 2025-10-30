import { Component, OnDestroy, OnInit, Output, EventEmitter } from "@angular/core";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ComponentAlertDialog } from '~/component/alert/alert-dialog/alert-dialog.component';
import { ProcessComponent } from '../process/process.component';
import { globals } from "~/common-globals";
import { Hrm_DepartmentService } from "~/services/api/hrm/department.service";
import { IDepartment } from "~/services/api/hrm";
import { finalize, take } from "rxjs/operators";
import { DepartmentCode, TeamCode } from "~/utils";
import { TranslateService } from "@ngx-translate/core";

@Component({
    selector: "app-get-list-department",
    templateUrl: "./get-list.component.html",
})
export class GetListComponent implements OnInit, OnDestroy {

    constructor(
        public router: Router,
        public globals: globals,
        public dialog: MatDialog,
        private alertActionService: AlertActionService,
        private translate:TranslateService
    ) { }
    @Output() filter = new EventEmitter<number>();
    dataList: IDepartment[] = []
    loading = true;
    check = 0
    ngOnInit(): void {
        this.getList();
    }

    ngOnDestroy(): void { }

    onCheckItem(id: number) {
        this.check = +id;
        this.filter.emit(+id);
    }

    /* =========================== GET LIST =========================== */

    getList = () => {
        Hrm_DepartmentService.get_list$({ lastId: this.globals.lastIdDefault, key_search: '' }, this.alertActionService).pipe(take(1), finalize(() => {
            this.loading = false;
        })).subscribe((res) => {
            this.dataList = res.data;
            if (this.dataList.length && !this.check) this.onCheckItem(this.dataList[0].id);
        })
    }

    /* =========================== DELETE =========================== */

    onDelete(item: IDepartment) {
        const dialogRef = this.dialog.open(ComponentAlertDialog, {
            width: "450px",
            data: {
                message: 'alertDelete',
                action: 'delete',
                params: {
                    titleMessage: 'department',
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
        Hrm_DepartmentService.delete$({ id: id }, this.alertActionService).pipe(take(1), finalize(() => {
            this.loading = false;
        })).subscribe(() => {
            this.getList();
        })
    }


    /* =========================== UPDATE =========================== */

    onProcess(item: Partial<IDepartment>) {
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

     isValidEnum = (value: string): boolean => {
        return Object.values(DepartmentCode).includes(value as DepartmentCode);
    };

    contentTooltip(code:string):string{
        switch(code){
            case DepartmentCode.THU_MUA: return  'departmentTooltip_THU_MUA';
            default: return '';
        }
    }
}