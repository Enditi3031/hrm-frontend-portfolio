import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { globals } from '~/common-globals';
import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';
import { Config_ConfigSmtpService } from '~/services/api/config/config_smtp.service';
import { finalize, take } from 'rxjs/operators';

@Component({
    selector: 'app-sendmail',
    templateUrl: './send-mail.component.html'
})
export class SendMailComponent implements OnInit {

    private connect: Subscription;
    public fm: FormGroup;
    public id: any = 0;
    public loading = true; //Kiểm tra biến này để loading trang khi gọi dữ liệu
    public loadingBtn = false; //Kiểm tra biến này trước khi lưu thay đổi giá trị false và thay dổi khi gọi funct callBackSubmit vor timeOutFunct

    constructor(
        public globals: globals,
        private fbInfo: FormBuilder,
        private alertActionService: AlertActionService,
        public dialogRef: MatDialogRef<SendMailComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) { }

    ngOnInit() {
        this.fmInfoConfig()
    }

    ngOnDestroy() {
        if (this.connect) {
            this.connect.unsubscribe();
        }
    }

    fmInfoConfig(item: any = "") {
        item = item && typeof item === "object" ? item : {};
        const config: any = {
            email: ['', [Validators.required]],
            subject: ['Test cấu hình mail smtp', [Validators.required]],
            content: ['Test cấu hình mail smtp', [Validators.required]],
        };
        this.fm = this.fbInfo.group(config);
        this.loading = false;
    }
    /* =========================== PROCESS =========================== */
    onProcess = () => {
        if (!this.fm.valid || this.loadingBtn) return;
        this.loadingBtn = true
        const value = this.fm.value
        const sendParams = {
            email: value.email,
            subject: value.subject,
            content: value.content,
            smtp_method: this.data.smtp_method,
            smtp_server: this.data.smtp_server,
            smtp_port: +this.data.smtp_port,
            time_connect: +this.data.time_connect,
            user: this.data.user,
            password: this.data.password
        }
        Config_ConfigSmtpService.send_mail$(sendParams, this.alertActionService)
            .pipe(take(1), finalize(() => {
                this.loading = false;
                this.loadingBtn = false;
            }))
            .subscribe((res) => {
                this.dialogRef.close(true)
            })
    }
}
