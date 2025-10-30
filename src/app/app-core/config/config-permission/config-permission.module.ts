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

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
];

import { PermissionGroupModule } from "./permission-group/permission-group.module";
import { PermissionByGroupModule } from "./permission-by-group/permission-by-group.module";
import { GetListComponent } from "./permission-by-group/main/main.component";

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: GetListComponent },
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
    PermissionGroupModule,
    PermissionByGroupModule,
  ],
  declarations: [],
  entryComponents: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ConfigPermissionModule { }
