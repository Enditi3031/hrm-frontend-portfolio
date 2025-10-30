import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { globals } from '~/common-globals';
import { ImageErrorHandlerUtils } from '~/utils/image-handle/image-err';

@Component({
    selector: 'app-login',
    templateUrl: './app-login.component.html',
})
export class AppLoginComponent implements OnInit {
    constructor(public globals: globals, public translate: TranslateService) { }
    ngOnInit() { }
    
    onSetTranslateApp(item: { value: string, title: string }) {
        this.translate.addLangs([item.value]);
        this.translate.setDefaultLang(item.value);
        const browserLang = this.translate.getBrowserLang();
        this.globals.app.logo
        const regex = new RegExp(`${item.value}`);
        if (regex.test(browserLang)) {
            this.translate.use(browserLang);
        } else {
            this.translate.use(item.value);
        }
        this.globals.setLanguage(item.value);
    }

    errorEventLoadAvatarError(event:any): void{
        ImageErrorHandlerUtils.onLoadLogoError(event);
    }
}
