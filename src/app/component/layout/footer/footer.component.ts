import { Component, Input, OnInit } from '@angular/core';
import { environment } from 'src/environments/environment';
import { ComponentDynamicService } from '~/component/component-dynamic/component-dynamic.service';

@Component({
    selector: 'app-component-layout-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss']
})
export class ComponentLayoutFooter implements OnInit {
    @Input() isLogin = false;
    constructor(
        private componentDynamicService: ComponentDynamicService
    ) { }


    ngOnInit() {
    }
    getTitleSystem(): string {
        if (environment.domain == environment.domain_uat) return 'uat_system';
        if (environment.domain == environment.domain_dev) return 'dev_system';
        return '';
    }

    openProductionExperience = () => {
        this.componentDynamicService.showProductionExperience({ drawCode: '', keyWord: '' });
    }

}
