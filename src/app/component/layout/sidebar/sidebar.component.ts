import { Component, OnInit, Output, EventEmitter, Renderer2, ElementRef, Input } from "@angular/core";
import { Router, NavigationEnd, ActivatedRoute } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { globals } from "../../../common-globals";
import { environment } from "src/environments/environment";
@Component({
    selector: "app-component-layout-sidebar",
    templateUrl: "./sidebar.component.html",
    styleUrls: ["./sidebar.component.scss"],
})
export class ComponentLayoutSidebar implements OnInit {

    constructor(
        public router: Router,
        public translate: TranslateService,
        public routerAct: ActivatedRoute,
        public globals: globals,
    ) { }

    @Input() items: any = {};
    user = this.globals.info;  
    company = environment.company;
    ngOnInit() { 

    }

    public search = {
        value: "",
        fields: ["title", "shortcuts"],
    };
}
