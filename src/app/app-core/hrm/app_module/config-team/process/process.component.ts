import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { globals } from "~/common-globals";
import { Hrm_TeamService, ITeam } from "~/services/api/hrm";
import { finalize, take } from "rxjs/operators";

@Component({
    selector: "app-position-process",
    templateUrl: "./process.component.html",
})


export class ProcessComponent implements OnInit, OnDestroy {
    constructor(
        public globals: globals,
        private fbInfo: FormBuilder,
        private alertActionService: AlertActionService,
        public dialogRef: MatDialogRef<ProcessComponent>,
        @Inject(MAT_DIALOG_DATA) public data: Partial<ITeam>
    ) {
    }
    private subs = new Subscription();
    fm: FormGroup;
    loading = false;
    loadingBtn = false;
    ngOnInit() { this.fmInfoConfig(this.data) }
    ngOnDestroy() { this.subs.unsubscribe() }
    fmInfoConfig(item: Partial<ITeam>) {
        const config = {
            code: [item.code || '', [Validators.required]],
            name: [item.name || '', [Validators.required]],
            department_id: [+item.department_id || '', [Validators.required]]
        };
        this.fm = this.fbInfo.group(config);
        this.loading = false;
        this.loadingBtn = false;
    }
    /* =========================== PROCESS =========================== */
    onProcess = () => {
        if (!this.fm.valid || this.loadingBtn) return;
        const value = this.fm.getRawValue();
        if (!this.data.id) {
            Hrm_TeamService.insert$(value, this.alertActionService).pipe(take(1), finalize(() => {
                this.loadingBtn = false
            })).subscribe(() => {
                this.dialogRef.close(true)
            })
            return;
        }
        Hrm_TeamService.update$({ id: this.data.id, ...value }, this.alertActionService).pipe(take(1), finalize(() => {
            this.loadingBtn = false
        })).subscribe(() => {
            this.dialogRef.close(true)
        })
    }
}