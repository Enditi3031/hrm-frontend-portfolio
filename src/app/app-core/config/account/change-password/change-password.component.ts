import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';
import { globals } from "~/common-globals";
import { Admin_AccountService } from '~/services/api/admin/account.service';
import { IAccount } from '~/services/api/admin';
import { finalize, take } from 'rxjs/operators';

@Component({
    selector: 'app-change-password',
    templateUrl: './change-password.component.html'
})
export class ChangePasswordComponent implements OnInit {
    constructor(
        public fbInfo: FormBuilder,
        public globals: globals,
        public dialogRef: MatDialogRef<ChangePasswordComponent>,
        private alertActionService: AlertActionService,
        @Inject(MAT_DIALOG_DATA) public data: IAccount
    ) { }

    formGroup: FormGroup;
    loadingBtn = false;
    ngOnInit(): void {
        this.fmInfoConfig(this.data);
    }

    fmInfoConfig(item: IAccount) {
        const config = {
            name: [item.name || '', Validators.required],
            username: [item.username, Validators.required],
            password: ["", Validators.required],
        };
        this.formGroup = this.fbInfo.group(config);
    }
    //==========================CHANGE PASSWORD ACCOUNT==========================
    changePassword(): void {
        if (this.loadingBtn) return;
        if (!this.formGroup.valid) return;
        this.loadingBtn = true;
        Admin_AccountService.change_password$(this.formGroup.getRawValue(), this.alertActionService).pipe(take(1), finalize(() => {
            this.loadingBtn = false;
        })).subscribe(() => {
            this.dialogRef.close(true);
        })
    }
}