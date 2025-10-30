import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";

const componentList = [
    ComponentButtonModule,
    ComponentInputModule,
    ComponentTableModule,
    ComponentLabelModule,
    ComponentLoadingModule
];

import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { MatListModule } from "@angular/material/list";
import { MatIconModule } from "@angular/material/icon";
const materialList = [
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatListModule,
    MatExpansionModule,
    MatButtonModule,
    MatMenuModule,
    MatIconModule
];

import { GetListComponent } from "./get-list/get-list.component";
import { ProcessComponent } from "./process/process.component";

@NgModule({
    imports: [
        CommonModule,
        TranslateModule,
        FormsModule,
        ReactiveFormsModule,
        materialList,
        componentList,
    ],
    declarations: [GetListComponent, ProcessComponent],
    exports: [GetListComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ConfigPositionModule { }