import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { globals } from "~/common-globals";
import { IDepartment } from "~/services/api/hrm";
import { Hrm_DepartmentService } from "~/services/api/hrm/department.service";
import { finalize, take } from "rxjs/operators";

@Component({
    selector: "app-department-process",
    templateUrl: "./process.component.html",
})

export class ProcessComponent implements OnInit, OnDestroy {


    constructor(
        public globals: globals,
        private fbInfo: FormBuilder,
        private alertActionService: AlertActionService,
        public dialogRef: MatDialogRef<ProcessComponent>,
        @Inject(MAT_DIALOG_DATA) public data: Partial<IDepartment>
    ) {
    }

    fm: FormGroup;
    loading = true; //Kiểm tra biến này để loading trang khi gọi dữ liệu
    loadingBtn = false; //Kiểm tra biến này trước khi lưu thay đổi giá trị false và thay dổi khi gọi funct callBackSubmit vor timeOutFunct


    ngOnInit() {
        this.fmInfoConfig(this.data || {});
    }

    ngOnDestroy() {

    }

    fmInfoConfig(item: Partial<IDepartment>) {

        const config: any = {
            code: [item.code || '', [Validators.required]],
            name: [item.name || '', [Validators.required]]
        };

        this.fm = this.fbInfo.group(config);

        this.loading = false;
        this.loadingBtn = false;
    }


    onProcess = () => {
        if (!this.fm.valid || this.loadingBtn) return;
        this.loadingBtn = true
        const value = this.fm.getRawValue();
        if (!this.data.id) {
            Hrm_DepartmentService.insert$(value, this.alertActionService).pipe(take(1), finalize(() => {
                this.loadingBtn = false
            })).subscribe(() => {
                this.dialogRef.close(true)
            })
            return;
        }
        Hrm_DepartmentService.update$({ id: this.data.id, ...value }, this.alertActionService).pipe(take(1), finalize(() => {
            this.loadingBtn = false
        })).subscribe(() => {
            this.dialogRef.close(true)
        })
    }
}