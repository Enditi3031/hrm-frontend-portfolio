import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentButtonModule } from "~/component/button";
import { ComponentTableModule } from "~/component/table";
import { ComponentInputModule, ComponentInputFileModule } from "~/component/input";
import { ComponentLoadingModule, ComponentLabelModule, } from "~/component/index";

import { ConfigAppComponent } from "./config-app.component";

const componentList = [
    ComponentButtonModule,
    ComponentInputModule,
    ComponentTableModule,
    ComponentLoadingModule,
    ComponentLabelModule,
    ComponentInputFileModule,
    HeaderMatModule
];

import { MatCardModule } from "@angular/material/card";
import { HeaderMatModule } from "~/component/header-mat/header-mat.module";

const materialList = [MatCardModule];

const childRoutes: Routes = [
    { path: "", component: ConfigAppComponent },
];

@NgModule({
    imports: [
        CommonModule,
        TranslateModule,
        RouterModule.forChild(childRoutes),
        FormsModule,
        ReactiveFormsModule,

        materialList,
        componentList,
    ],
    declarations: [ConfigAppComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class configAppModule { }