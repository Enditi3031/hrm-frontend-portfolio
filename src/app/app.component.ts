import { Component, OnInit, OnDestroy } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { globals } from "./common-globals";
import { Meta, Title } from "@angular/platform-browser";
import { timer } from "rxjs";
import { finalize, take } from "rxjs/operators";
import * as moment from "moment";
import { environment } from "src/environments/environment";
import { socket_sv } from "./utils";
import { Config_ConfigAppService } from "./services/api/config/config_app.service";

@Component({
    selector: "app-root",
    templateUrl: "./app.component.html",
})

export class AppComponent implements OnDestroy, OnInit {
    constructor(
        public translate: TranslateService,
        public globals: globals,
        private title: Title,
        private meta: Meta,
    ) {
    }
    ngOnInit() {
        socket_sv.setNewConnection();
        timer(100).pipe(take(1)).subscribe(() => {
            this.onSetTranslateApp();
            this.getById();
        });
    }
    detectLoginOutDate(): void {
        const date = this.globals.localStorageUSER.info.get().date_login;
        if (date != moment().format('DD/MM/YYYY')) this.globals.localStorageUSER.logout.submit();
    }

    ngOnDestroy(): void { }

    onSetTranslateApp() {
        let language = window.localStorage.getItem('language');
        if (!language) {
            this.globals.setLanguage('vi');
            language = 'vi';
        }
        this.translate.addLangs([language]);
        this.translate.setDefaultLang(language);
        const browserLang = this.translate.getBrowserLang();
        const regex = new RegExp(`${language}`);
        if (regex.test(browserLang)) {
            this.translate.use(browserLang);
        } else {
            this.translate.use(language);
        }
    }

    getById = () => {
        Config_ConfigAppService.get_by_id$({ id: 1 })
            .pipe(take(1), finalize(() => {
            }))
            .subscribe((res) => {
                const data: any = res.data;
                const item = {
                    title: data.title || "ERP",
                    description: data.description || "CHIPS - ERP",
                    logo: this.globals.apiUploadFile.get + this.globals.apiUploadPath.app + data.logo || "",
                    shortcut:
                        this.globals.apiUploadFile.get + this.globals.apiUploadPath.app + data.shortcut || "",
                    company_key: environment.company
                };
                this.globals.app = item;
                this.meta.updateTag({ name: "description", content: item.description });
                const shortcut = document.querySelector("[type='image/x-icon']");
                if (shortcut && item.shortcut) {
                    shortcut.setAttribute("href", item.shortcut);
                }
                this.title.setTitle(item.title);
            })
    };


}