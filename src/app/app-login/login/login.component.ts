import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import * as moment from "moment";
import { globals } from "../../common-globals";
import { CookieUtils } from "~/utils/data-application/cookie.utils";
import { Admin_AuthenService } from "~/services/api/admin/authen.service";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { finalize, take } from "rxjs/operators";
import { IUserApplication } from "~/services/api/admin";



@Component({
    selector: "app-login",
    templateUrl: "./login.component.html",
})
export class LoginComponent implements OnInit {

    constructor(
        public formBuilder: FormBuilder,
        public router: Router,
        public globals: globals,
        public fmBuilder: FormBuilder,
        public alertActionService: AlertActionService
    ) { }

    public fm: FormGroup;

    ngOnInit() {
        this.fmConfig({});
    }

    fmConfig(data: { account?: string, password?: string }) {
        this.fm = this.fmBuilder.group({
            account: [data.account || "", [Validators.required]],
            password: [data.password || "", [Validators.required]],
        });
    }
    loading: boolean = true
    loadingBtn: boolean = false
    onSubmit = () => {
        if (this.fm.invalid || this.loadingBtn) return;
        this.loadingBtn = true;
        Admin_AuthenService.login$(this.fm.getRawValue(), this.alertActionService)
            .pipe(take(1), finalize(() => { this.loadingBtn = false }))
            .subscribe((res) => {
                CookieUtils.setCookieToken(res.data.user, moment().add(2, 'years').toDate().toUTCString());
                const data_save: IUserApplication = { ...res.data.user, screen: res.data.screen }
                this.globals.localStorageUSER.info.set(data_save);
                CookieUtils.setCookieToken(data_save, moment().add(2, 'years').toDate().toUTCString());
                if (data_save.screen && data_save.screen.length > 0) {
                    this.router.navigate(["/category"]);
                } else {
                    this.router.navigate(["/not-permission"]);
                }
            })
    }
}