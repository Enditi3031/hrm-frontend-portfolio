import { Component, OnInit, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { globals } from "~/common-globals";
import { Hrm_NumberYearService, IFromNumberYear, INumberYear } from "~/services/api/hrm";
import * as moment from "moment";
import { finalize, take } from "rxjs/operators";
import { CompanyName } from "~/utils";
import { environment } from "src/environments/environment";
import { F } from "~/services/api";
@Component({
    selector: "app-process-account",
    templateUrl: "./process.component.html",
})
export class ProcessComponent implements OnInit {

    constructor(
        public fbInfo: FormBuilder,
        public globals: globals,
        public dialogRef: MatDialogRef<ProcessComponent>,
        private alertActionService: AlertActionService,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) { }

    public formGroup: FormGroup;
    public id = 0;
    loading = true;
    loadingBtn = false;
    readonly company = environment.company;
    readonly CompanyName = CompanyName;
    ngOnInit(): void {
        this.id = +this.data.id || 0
        this.fmInfoConfig(this.data);
    }

    fmInfoConfig(item?: INumberYear) {
        const config: F<IFromNumberYear> = {
            code: [item.code || '', [Validators.required]],
            name: [item.name || '', [Validators.required]],
            coefficient: [+item.coefficient || 0, [Validators.required]],
            number_year: [+item.number_year || 0],
            effective_date: [item.effective_date || moment().format("YYYYMMDD"), [Validators.required]],
            note: [item.note || ""],
        };
        this.formGroup = this.fbInfo.group(config);
    }
    //========================== SUBMIT ==========================
    onSubmit(): void {
        if (this.loadingBtn || !this.formGroup.valid) return;
        this.loadingBtn = true;
        const value = this.formGroup.getRawValue();
        if (this.id > 0) {
            Hrm_NumberYearService.update$({ ...value, id: this.id }, this.alertActionService)
                .pipe(take(1), finalize(() => this.loadingBtn = false))
                .subscribe((res) => {
                    this.dialogRef.close(true)
                })
        } else {
            Hrm_NumberYearService.insert$(value, this.alertActionService)
                .pipe(take(1), finalize(() => this.loadingBtn = false))
                .subscribe((res) => {
                    this.dialogRef.close(true)
                })
        }
    }
}