import { Component, Input, OnDestroy, OnInit, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { SendMailComponent } from "../send-mail/send-mail.component";
import { Config_ConfigSmtpService } from "~/services/api/config/config_smtp.service";
import { finalize, take } from "rxjs/operators";
@Component({
    selector: "app-config_smtp-process",
    templateUrl: "./process.component.html",
})

export class ProcessComponent implements OnInit, OnDestroy {

    @Input() item: any = {};
    private connect: Subscription;
    public fm: FormGroup;
    public loading = true; //Kiểm tra biến này để loading trang khi gọi dữ liệu
    public loadingBtn = false; //Kiểm tra biến này trước khi lưu thay đổi giá trị false và thay dổi khi gọi funct callBackSubmit vor timeOutFunct
    public dataListMethod: any = [
        { name: 'TLS', value: 'tls', port: 587 },
        { name: 'SSL', value: 'ssl', port: 465 },
        { name: 'None', value: 'None', port: 25 },
    ]
    constructor(
        public globals: globals,
        private fbInfo: FormBuilder,
        private alertActionService: AlertActionService,
        public dialog: MatDialog,
    ) { }

    ngOnInit() {
        this.fmInfoConfig(this.item)
    }

    ngOnDestroy() {
        if (this.connect) {
            this.connect.unsubscribe();
        }
    }

    fmInfoConfig(item: any = "") {
        item = item && typeof item === "object" ? item : {};
        const password = item.password || '' //item.password] ? atob(item.password].toString()) : ''
        const config: any = {
            id: [item.id || 0, [Validators.required]],
            email: [item.email || '', [Validators.required]],
            password: [password || '', [Validators.required]],
            server: [item.server || '', [Validators.required]],
            time_connect: [+item.time_connect || 10000, [Validators.required]],
            smtp_method: [item.smtp_method || 'tls', [Validators.required]],
            port: [+item.port || 587, [Validators.required]],
            smtp_type: [item.smtp_type || ''],
            smtp_type_name: [item.smtp_type_name || ''],
        };
        this.fm = this.fbInfo.group(config);
        this.fm.controls.smtp_method.valueChanges.subscribe((value: string) => {
            const item = this.dataListMethod.find((item: any) => item.value === value)
            this.fm.controls.port.setValue(item.port || 587)
        })
        this.loading = false;
    }
    /* =========================== PROCESS =========================== */
    onProcess = () => {
        if (!this.fm.valid || this.loadingBtn) return;
        this.loadingBtn = true
        const value = {
            id: this.fm.value.id,
            smtp_method: this.fm.value.smtp_method,
            smtp_server: this.fm.value.server,
            smtp_port: +this.fm.value.port,
            time_connect: +this.fm.value.time_connect,
            user: this.fm.value.email,
            password: this.fm.value.password
        }
        Config_ConfigSmtpService.update$(value, this.alertActionService)
            .pipe(take(1), finalize(() => {
                this.loading = false;
                this.loadingBtn = false;
            }))
            .subscribe((res) => { })
    }

    /* =========================== PROCESS =========================== */
    onSendMail = () => {
        const value = this.fm.value
        const item = {
            smtp_method: value.smtp_method,
            smtp_server: value.server,
            smtp_port: +value.port,
            time_connect: +value.time_connect,
            user: value.email,
            password: value.password
        }
        this.dialog.open(SendMailComponent, {
            width: "350px",
            disableClose: true,
            data: item,
        });
    }
}