import { Component, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { Subscription } from 'rxjs';
import { debounceTime, finalize, take } from 'rxjs/operators';
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { globals } from "~/common-globals";
import { Table } from "~/utils/models/table.interface";
import { ITemplatePrint } from "~/services/api/config";
import { Config_ConfigTemplateService } from "~/services/api/config/config_template.service";
import { IParamGetList } from "~/services/api";
import { SCREEN_CONFIG } from "~/utils/constant";

@Component({
    selector: "app-get-list-template",
    templateUrl: "./get-list.component.html",
})
export class GetListComponent implements OnInit, OnDestroy {

    constructor(
        public router: Router,
        public globals: globals,
        public dialog: MatDialog,
        private alertActionService: AlertActionService,
        private activatedRoute: ActivatedRoute
    ) { }


    public loading = true;
    public flags = true;
    public table: Table<ITemplatePrint, { lastId: number; keySearch: string; group: string }> = {
        cols: [
            { title: "stt", field: "index", show: true, sort: false },
            { title: "code", field: 'code', show: true, sort: true },
            { title: "name", field: 'name', show: true, sort: true },
            { title: "type", field: 'template_type_name', show: true, sort: true },
            { title: "note", field: 'note', show: true, sort: true },
            { title: 'updateName', field: 'update_nm', show: true, sort: true },
            { title: "dateUpdate", field: 'update_time', type: "datetime", show: true, sort: true, },
            { title: "action", field: "action", show: true, sort: false },
        ],
        data: [],
        total: 0,
        valueSearch: "",
        lastId: 9999999999999
    };

    private subs = new Subscription();

    list_group: string[] = [];
    group: string = '';

    ngOnInit(): void {
        this.subs.add(
            this.activatedRoute.url.pipe(debounceTime(500)).subscribe((params: any) => {
                this.getList({});
                this.get_list_group();
            })
        );
    }
    ngOnDestroy(): void {
        this.subs.unsubscribe();
    }

    selectItem(item: string): void {
        item == this.group? this.group = '':this.group = item;
        this.getList({ group: this.group })
    }

    /* =========================== GET LIST =========================== */

    getList = (sendParams: Partial<{ lastId: number; keySearch: string; group: string }>) => {
        this.table.params = {
            lastId: sendParams.lastId || 9999999999999,
            keySearch: sendParams.keySearch || '',
            group: sendParams.group || this.group

        };
        this.group = this.table.params.group || '';
        Config_ConfigTemplateService.get_list$(this.table.params, this.alertActionService).pipe(take(1), finalize(() => {
            this.loading = false;
        })).subscribe((res) => {
            this.table.data = res.data;
            this.table.lastId = res.lastId;
            this.table.total = res.rowTotal;
        })
    };

    get_list_group = () => {
        Config_ConfigTemplateService.get_list_group$().pipe(take(1), finalize(() => {
            this.loading = false;
        })).subscribe((res) => {
            this.list_group = res.data;
        })
    };

    /* =========================== DELETE =========================== */

    onDelete(item: ITemplatePrint) {
        const dialogRef = this.dialog.open(ComponentAlertDialog, {
            width: "450px",
            data: {
                message: "alertDelete",
                action: "delete",
                params: {
                    titleMessage: "",
                    name: item.name,
                },
                icon: "question_mark",
            },
        });
        dialogRef.afterClosed().pipe(take(1)).subscribe((result) => {
            if (result && result == true) {
                this.postDelete(item.id);
            }
        });
    }

    postDelete = (id: number) => {
        Config_ConfigTemplateService.delete$({ id }, this.alertActionService).pipe(take(1), finalize(() => {

        })).subscribe((res) => {
            this.getList({});
        })

    };


    /* =========================== UPDATE =========================== */

    onUpdate(item: ITemplatePrint): void {
        // this.router.navigate([SCREEN_CONFIG.cau_hinh_mau_in.link + "/process/"], {
        //     queryParams: {
        //         id: `${this.globals.crypto.encrypt(item.id)}`,
        //     },
        // });
    }
}
