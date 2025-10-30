import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from "@angular/material/card";
import { NgxQRCodeModule } from '@techiediaries/ngx-qrcode';
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";

import { GetListComponent } from "./get-list/get-list.component";
import { ProcessComponent } from "./process/process.component";


const componentList = [
    ComponentButtonModule,
    ComponentInputModule,
    ComponentTableModule,
    ComponentLabelModule,
    ComponentLoadingModule,
];

const materialList = [MatCardModule, MatInputModule, MatIconModule, MatTooltipModule];

const childRoutes: Routes = [
    { path: "", redirectTo: "get-list" },
    { path: "get-list", component: GetListComponent }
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
        NgxQRCodeModule
    ],
    declarations: [
        GetListComponent,
        ProcessComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class NumberYearModule { }
