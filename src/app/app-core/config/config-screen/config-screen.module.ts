import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatCheckboxModule } from "@angular/material/checkbox";

const materialList = [MatCardModule, MatExpansionModule, MatCheckboxModule];

import { ComponentInputModule } from "~/component/input";
import {
  ComponentLoadingModule,
  ComponentLabelModule,
} from "~/component/index";

import { ComponentButtonModule } from "~/component/button";
import { ComponentTableModule } from "~/component/table";
import { ConfigScreenModule } from "./config-screen/config-screen.module";
import { ConfigScreenBrainModule } from "./config-screen-brain/config-screen-brain.module";
import { GetListConfigScreenBrainComponent } from "./config-screen-brain/main/main.component";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
];


const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: GetListConfigScreenBrainComponent },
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
    ConfigScreenModule,
    ConfigScreenBrainModule,
  ],
  declarations: [],
  entryComponents: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ConfigScreenBrain_Module { }
