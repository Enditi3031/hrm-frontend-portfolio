import { Component, OnDestroy, OnInit, Output, EventEmitter, Input } from "@angular/core";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';
import { ComponentAlertDialog } from '~/component/alert/alert-dialog/alert-dialog.component';
import { globals } from "~/common-globals";
import { ProcessComponent } from '../process/process.component';
import { finalize, take } from 'rxjs/operators';
import { ITeam } from '~/services/api/hrm/hrm.interface';
import { Hrm_TeamService } from "~/services/api/hrm";
import { TeamCode } from "~/utils";

@Component({
    selector: "app-get-list-team",
    templateUrl: "./get-list.component.html",
})
export class GetListComponent implements OnInit, OnDestroy {
    @Input() views: boolean = false
    constructor(
        public router: Router,
        public globals: globals,
        public dialog: MatDialog,
        private alertActionService: AlertActionService,
    ) { }

    loading: boolean = true;
    @Output('filter') filter = new EventEmitter<number>();
    dataList: ITeam[] = [];
    ngOnInit(): void {
        this.getList();
    }
    ngOnDestroy(): void { }
    check = 0
    onCheckItem(id: number) {
        this.check = +id;
        this.filter.emit(+id);
    }
    /* =========================== GET LIST =========================== */
    getList = () => {
        Hrm_TeamService.get_list$({ lastId: this.globals.lastIdDefault, key_search: '' }, this.alertActionService).pipe(take(1), finalize(() => {
            this.loading = false;
        })).subscribe((data) => {
            this.dataList = data.data;
            if (this.dataList.length && !this.check) this.onCheckItem(this.dataList[0].id);
        })
    }
    /* =========================== DELETE =========================== */
    onDelete(item: ITeam) {
        const dialogRef = this.dialog.open(ComponentAlertDialog, {
            width: "450px",
            data: {
                message: 'alertDelete',
                action: 'delete',
                params: {
                    titleMessage: 'team',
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
        Hrm_TeamService.delete$({ id: id }, this.alertActionService).pipe(take(1), finalize(() => {
            this.loading = false;
        })).subscribe(() => {
            this.getList();
        })
    }
    /* =========================== UPDATE =========================== */
    onProcess(item: ITeam) {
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
        return Object.values(TeamCode).includes(value as TeamCode);
    };

    contentTooltip(code: string): string {
        switch (code) {
            case TeamCode.MUA_HANG: return 'teamTooltip_MUA_HANG';
            case TeamCode.GIA_CONG_NGOAI: return 'teamTooltip_GIA_CONG_NGOAI';
            case TeamCode.DICH_VU: return 'teamTooltip_DICH_VU';
            case TeamCode.PACKING: return 'teamTooltip_PACKING';
            case TeamCode.QC: return 'teamTooltip_QC';
            default: return '';
        }
    }
}

