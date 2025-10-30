import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { globals } from '../../common-globals';
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { Admin_AuthenService } from '~/services/api/admin/authen.service';
import { finalize, take } from 'rxjs/operators';
import { Admin_AccountService } from '~/services/api/admin/account.service';
@Component({
    selector: 'app-forgot-password',
    templateUrl: './forgot-password.component.html',
})
export class ForgotPasswordComponent implements OnInit {

    constructor(
        public fbInfo: FormBuilder,
        public globals: globals,
        public router: Router,
        private alertActionService: AlertActionService,
    ) { }

    public fm: FormGroup;
    public fmOtp: FormGroup
    public fmResetPassword: FormGroup
    public loading = true;
    public flags = true;
    public step = 0


    ngOnInit() { this.fmInfoConfig() }

    fmInfoConfig() {
        this.step = 0
        const config = {
            account: ['', [Validators.required, Validators.email]]
        };
        this.fm = this.fbInfo.group(config);
        this.loading = false;
        this.flags = true;
    }
    fmOtpConfig(data:{account:string}) {
        this.step = 1
        const config = {
            account: [data.account, [Validators.required, Validators.email]],
            otp: ['', [Validators.required]]
        };
        this.fmOtp = this.fbInfo.group(config);
        this.loading = false;
        this.flags = true;
    }
    fmResetPasswordConfig(data:{id:number}) {
        this.step = 2
        const config = {
            id: [+data.id, [Validators.required]],
            password: ['', [Validators.required]]
        };
        this.fmResetPassword = this.fbInfo.group(config);
        this.loading = false;
        this.flags = true;
    }

    checkAccount = () => {
        if (!this.fm.valid || !this.flags) return;
        this.flags = false;
        const account = this.fm.getRawValue().account;
        Admin_AccountService.get_by_email$({account:account}, this.alertActionService).pipe(take(1), finalize(()=>{
            this.loading = false;
            this.flags = true;
        })).subscribe(()=>{
            this.fmOtpConfig({ account:account })
        })
    };

    checkOtp = () => {
        if (!this.fmOtp.valid || !this.flags) return;
        this.flags = false;
        Admin_AuthenService.check_otp$(this.fmOtp.value, this.alertActionService).pipe(take(1), finalize(()=>{
            this.loading = false;
            this.flags = true;
        })).subscribe((res)=>{
            this.fmResetPasswordConfig({ id:res.data.id });
        })
    };

    checkResetPassword = () => {
        if (!this.fmOtp.valid || !this.flags) return;
        this.flags = false;
        Admin_AuthenService.reset_password$( this.fmResetPassword.value, this.alertActionService).pipe(take(1), finalize(()=>{
            this.loading = false;
            this.flags = true;
        })).subscribe(()=>{
            this.router.navigate(["/admin/login"]);
        })
    };

}