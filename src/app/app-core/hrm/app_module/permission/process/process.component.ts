import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { Admin_PermissionGroupService, IPermissionGroup } from "~/services/api/admin";
@Component({
    selector: "app-position-process",
    templateUrl: "./process.component.html",
})


export class ProcessComponent implements OnInit, OnDestroy {
    private connect: Subscription;
    public fm: FormGroup;
    public id: any = 0;
    public loading = false; //Kiểm tra biến này để loading trang khi gọi dữ liệu
    public flags = true; //Kiểm tra biến này trước khi lưu thay đổi giá trị false và thay dổi khi gọi funct callBackSubmit vor timeOutFunct
    constructor(
        private fbInfo: FormBuilder,
        private alertActionService: AlertActionService,
        public dialogRef: MatDialogRef<ProcessComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) {
    }
    ngOnInit() {
        this.id = +this.data.id
        if (this.id > 0) {
            this.getById(this.id)
        } else {
            this.fmInfoConfig()
        }
    }
    ngOnDestroy() {
        if (this.connect) { this.connect.unsubscribe(); }
    }
    fmInfoConfig(item: any = "") {
        item = item && typeof item === "object" ? item : {};
        const config: any = {
            code: [item.code || '', [Validators.required]],
            name: [item.name || '', [Validators.required]],
            note: [item.note || '', []]
        };
        this.fm = this.fbInfo.group(config);
        this.loading = false;
        this.flags = true;
    }
    /* =========================== GET BY ID =========================== */
    getById = (id: number) => {
        Admin_PermissionGroupService.get_by_id$({ id: id }, this.alertActionService)
            .pipe(take(1), finalize(() => this.loading = false))
            .subscribe((res) => {
                this.fmInfoConfig(res.data);
            })
    }
    /* =========================== PROCESS =========================== */
    onProcess = () => {
        if (!this.fm.valid || !this.flags) return;
        const value: IPermissionGroup = this.fm.value
        if (+this.id > 0) {
            Admin_PermissionGroupService.update$({ ...value, ...{ id: this.id } }, this.alertActionService)
                .pipe(take(1), finalize(() => this.loading = false))
                .subscribe((res) => {
                    this.dialogRef.close(true)
                })
        } else {
            Admin_PermissionGroupService.insert$(value, this.alertActionService)
                .pipe(take(1), finalize(() => {
                    this.loading = false;
                    this.flags = false;
                }))
                .subscribe((res) => {
                    this.dialogRef.close(true)
                })
        }
    }
}