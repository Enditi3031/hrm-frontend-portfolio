import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup, Validators } from "@angular/forms";
import { Subscription } from "rxjs";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ActivatedRoute, Router } from "@angular/router";
import { globals } from "~/common-globals";
import { F } from "~/services/api";
import { IParamInsertTemplate, ITemplatePrint } from "~/services/api/config";
import { Config_ConfigTemplateService } from "~/services/api/config/config_template.service";
import { finalize, take } from "rxjs/operators";
import { SCREEN_CONFIG } from "~/utils/constant";
import { Lang } from "~/component/component-select/select-language/select-language.enum";
import { ck_editor } from "~/utils/constant";

@Component({
    selector: "app-transport-costs-process",
    templateUrl: "./process.component.html",
})
export class ProcessComponent implements OnInit, OnDestroy {

    constructor(
        public globals: globals,
        public router: Router,
        private fbInfo: FormBuilder,
        private alertActionService: AlertActionService,
        private activatedRoute: ActivatedRoute
    ) { }

    private subs = new Subscription();
    public fm: FormGroup;
    public id: number = 0;
    public loading = true;
    public loadingBtn = false; 

    readonly Lang = Lang;

    // public dataListMethod: any = [
    //     { name: "Mẫu in PDF", value: "1" },
    //     { name: "Mẫu gửi Mail", value: "2" },
    // ];

    readonly ck_editor =ck_editor;

    lang = new FormControl(Lang.vi);

    ngOnInit() {
        this.subs.add(this.activatedRoute.queryParams.subscribe(
            (params: any) => {
                if (params && params.id) {
                    this.id = +this.globals.crypto.decrypt(params.id);
                }
                if (+this.id > 0) this.getById(+this.id);
                else this.fmInfoConfig({});
            }
        ))
    }

    ngOnDestroy() {
        this.subs.unsubscribe();
    }

    fmInfoConfig(item: Partial<ITemplatePrint>) {
        const config: F<IParamInsertTemplate> = {
            code: [item.code || "", [Validators.required]],
            name: [item.name || "", [Validators.required]],
            detail_vi: [item.detail_vi || ""],
            detail_en: [item.detail_en || ""],
            detail_jp: [item.detail_jp || ""],
            template_type: ["1"],
            note: [item.note || ""],
            id: [item.id || 0],
            group: [item.group || '']
        };
        this.fm = this.fbInfo.group(config);
        this.loading = false;
        this.loadingBtn = false;
    }

    /* =========================== GET BY ID =========================== */

    getById = (id: number) => {
        Config_ConfigTemplateService.get_by_id$({id}, this.alertActionService).pipe(take(1), finalize(()=>{

        })).subscribe((res)=>{
            this.fmInfoConfig(res.data);
        })
    };

    onUpdate(id: number): void {
        // this.router.navigate([ SCREEN_CONFIG.cau_hinh_mau_in.link+ "/process/"], {
        //     queryParams: {
        //         id: `${this.globals.crypto.encrypt(id?.toString())}`,
        //     },
        // });
    }

    /* =========================== PROCESS =========================== */

    onProcess = () => {
        if (!this.fm.valid || this.loadingBtn) return;
        this.loadingBtn = true;
       
        if(!this.id){
            Config_ConfigTemplateService.insert$(this.fm.getRawValue(), this.alertActionService).pipe(take(1), finalize(()=>{
                this.loadingBtn = false;
            })).subscribe((res)=>{
                this.onUpdate(res.data.id);
            })
            return;
        }
        Config_ConfigTemplateService.update$(this.fm.getRawValue(), this.alertActionService).pipe(take(1), finalize(()=>{
            this.loadingBtn = false;
        })).subscribe((res)=>{

        })
    };
}
