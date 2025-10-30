import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { ComponentInputModule } from "~/component/input";
import { ComponentButtonModule } from "~/component/button";
import { ComponentTableModule } from "~/component/table";
import {
  ComponentLoadingModule,
  ComponentLabelModule,
} from "~/component/index";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLoadingModule,
  ComponentLabelModule,
];

const materialList = [MatCardModule];

import { ProcessComponent } from "./process/process.component";
import { MainComponent } from "./main/main.component";

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: MainComponent },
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
  declarations: [MainComponent, ProcessComponent],
  entryComponents: [ProcessComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CustomerModule { }
