import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { globals } from "~/common-globals";
import { Hrm_WorktimeTypeService, IWorktimeType } from "~/services/api/hrm";
import { finalize, take } from "rxjs/operators";

@Component({
    selector: "app-worktimestaff-process",
    templateUrl: "./process.component.html",
})

export class ProcessComponent implements OnInit, OnDestroy {
    constructor(
        public globals: globals,
        private fbInfo: FormBuilder,
        private alertActionService: AlertActionService,
        public dialogRef: MatDialogRef<ProcessComponent>,
        @Inject(MAT_DIALOG_DATA) public data: Partial<IWorktimeType>
    ) { }

    fm: FormGroup;
    id: any = 0;
    loading = false; //Kiểm tra biến này để loading trang khi gọi dữ liệu
    loadingBtn = false; //Kiểm tra biến này trước khi lưu thay đổi giá trị false và thay dổi khi gọi funct callBackSubmit vor timeOutFunct
    dataList = [
        { name: "addition", value: "1" },
        { name: "subtraction", value: "0" },
    ]

    ngOnInit() {
        this.fmInfoConfig(this.data || {})
    }

    ngOnDestroy() { }

    fmInfoConfig(item: Partial<IWorktimeType>) {
        const config = {
            code: [item.code || '', [Validators.required]],
            name: [item.name || '', [Validators.required]],
            type: [item.type || '1', [Validators.required]],
            note: [item.note || '']
        };
        this.fm = this.fbInfo.group(config);
        this.loading = false;
        this.loadingBtn = false;
    }
    onProcess = () => {
        if (!this.fm.valid || this.loadingBtn) return;
        const value = this.fm.getRawValue();
        if (!this.data.id) {
            Hrm_WorktimeTypeService.insert$(value, this.alertActionService).pipe(take(1), finalize(() => {
                this.loadingBtn = false
            })).subscribe(() => {
                this.dialogRef.close(true)
            })
            return;
        }
        Hrm_WorktimeTypeService.update$({ id: this.data.id, ...value }, this.alertActionService)
            .pipe(take(1), finalize(() => {
                this.loadingBtn = false
            })).subscribe(() => {
                this.dialogRef.close(true)
            })
    }
}