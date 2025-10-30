import { Component } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { debounceTime, finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { Table } from "~/utils/models/table.interface";
import { PrintComponent } from "../print/print.component";
import { Hrm_StaffService, IParamGetListStaff, IStaff } from "~/services/api/hrm";
import { ChangePasswordComponent } from "../../account/change-password/change-password.component";
import { ObjectBlockColor } from "~/utils";
import { IParamGetList } from "~/services/api";

@Component({
    selector: "app-staff-get-list",
    templateUrl: "./get-list.component.html",
})
export class GetListComponent {

    constructor(
        public router: Router,
        public globals: globals,
        public dialog: MatDialog,
        private alertActionService: AlertActionService,
        private activatedRoute: ActivatedRoute,
    ) { }
    subs = new Subscription();
    loading = true;
    table: Table<IStaff, IParamGetList> = {
        cols: [
            { title: "stt", field: "index", show: true, sort: false },
            { title: "staffCode", field: 'code', show: true, sort: true, },
            { title: "avatar", field: 'face_img', type: "img_avatar", show: true, sort: false },
            // { title: "CCCD", field: 'idNo', show: true, sort: true },
            { title: "fullName", field: 'name', show: true, sort: true },
            { title: "phone", field: 'phone', show: true, sort: true },
            { title: "email", field: 'email', show: false, sort: true },
            { title: "department", field: 'departmentName', show: true, sort: true, },
            { title: "position", field: 'positionName', show: true, sort: true },
            // { title: "startWorkingDate", field: 'startWorkingDate', type: "date", show: true, sort: true, },
            { title: "action", field: "action", type: "action", show: true, sort: true, },
        ],
        data: [],
        total: 0,
        lastId: 99999999999999999,
        valueSearch: "",
    };
    ngOnInit(): void {
        this.subs.add(
            this.activatedRoute.url
                .pipe(debounceTime(500))
                .subscribe(() => { this.getList({}) })
        );
    }
    ngOnDestroy(): void {
        this.subs.unsubscribe();
    }

    e_click_add() {
        this.router.navigate(["hrm/staff/import"], {
            queryParams: {},
        });
    }
    //========================== EXCEL ==========================
    btnAdd = {
        label: "importExcel",
        disabled: false,
        color: "primary",
        bage: 0,
        icon: "backup",
        loading: false,
    };
    //========================== PRINT ==========================
    list_item_print: IStaff[] = [];
    isShowPrintQr = false;
    selectAll = () => this.list_item_print = this.table.data
    removeAll = () => this.list_item_print = []
    removePrint = (index: number) => this.list_item_print.splice(index, 1);

    clickPrintQR(): void {
        this.dialog.open(PrintComponent, {
            width: "950px",
            data: this.list_item_print,
        });
    }
    closePrint(): void {
        this.isShowPrintQr = false;
        this.list_item_print = [];
    }
    onAddItemPrint(item: IStaff): void {
        if (this.list_item_print.some((d) => { return d.id == item.id })) return;
        if (this.list_item_print.length >= 1000) {
            this.alertActionService.warn('', 'alertPrintQRPlanMax');
            return;
        }
        this.list_item_print.push(item);
    }
    isExistsPrint(item: IStaff): boolean {
        return (this.list_item_print.some((d) => { return d.id == item.id }) )
    }
    // 
    onUpdate = (item: IStaff) => {
        this.router.navigate(['/hrm/staff/update'], {
            queryParams: {
                id: `${this.globals.crypto.encrypt(item.id)}`,
            },
        });
    };
    //========================== GET LIST ACCOUNT ==========================
    getList = (sendParams: Partial<IParamGetList>) => {
        this.table.params = {
            lastId: sendParams.lastId || 999999999999999999,
            keySearch: sendParams.keySearch,
            start_date:sendParams.start_date,
            end_date:sendParams.end_date
        };
        Hrm_StaffService.get_list$(this.table.params, this.alertActionService)
            .pipe(take(1), finalize(() => {
                this.loading = false;
            })).subscribe((res) => {
                this.table.data = res.data;
                this.table.total = res.rowTotal;
                this.table.lastId = res.lastId;
            })
    };
    //============================DELETE ACCOUNT============================
    onOpenPopupConfirmDelete(item: IStaff): void {
        const dialogRef = this.dialog.open(ComponentAlertDialog, {
            data: {
                message: "alertDeleteStaff",
                action: "delete",
                params: {
                    titleMessage: "",
                    name: item.name,
                },
                icon: "question_mark",
            },
        });
        this.subs.add(
            dialogRef.afterClosed().pipe(take(1)).subscribe((result) => {
                if (!result) {
                    dialogRef.close();
                    return;
                }
                this.deleteStaff(item.id);
            })
        );
    }
    deleteStaff(id: number): void {
        Hrm_StaffService.delete$({ id: id }, this.alertActionService)
            .pipe(take(1), finalize(() => { }))
            .subscribe(() => {
                this.getList({})
            })
    }

    onUpdateLock(id: number): void {
        Hrm_StaffService.block$({ id: id }, this.alertActionService)
            .pipe(take(1), finalize(() => { }))
            .subscribe(() => {
                this.getList({})
            })
    }
    //=========================== Change Password ===========================
    onChangePassword(item: IStaff) {
        const dialogRef = this.dialog.open(ChangePasswordComponent, {
            width: "350px",
            disableClose: true,
            data: { username: item.name },
        });
        dialogRef.afterClosed().subscribe((result: any) => {
            if (result == true) {
                this.getList({});
            }
        });
    }
    //=========================== Change Password ===========================
    onView(item:IStaff){
        // console.log(item)
        // const dialogR = this.dialog.open(GetDetailComponent,{
        //      width: "1300px",
        //     disableClose: true,
        //     data: item
        // });
        // dialogR.afterClosed().subscribe(() =>{
            
        // })
        this.router.navigate(['/hrm/staff/view'], {
            queryParams: {
                item: this.globals.crypto.encrypt(JSON.stringify(item))
            },
        });
    }
}
