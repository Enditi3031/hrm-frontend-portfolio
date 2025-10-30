import { CommonModule } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { RouterModule, Routes } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentLoadingModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { LayoutDirectiveModule } from "~/directive/layout/layout-directive.module";

import { ComponentSearchObjectApiModule } from "~/component/component-search/search-object-api/search-object-api.module";
import { ComponentSelectBizApiModule } from "~/component/component-select/select-biz-api/select-biz-api.module";

const MaterialList = [MatCardModule];

const ComponentList = [
  ComponentLoadingModule,
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentSearchObjectApiModule,
  ComponentSelectBizApiModule,
];
import { GetListComponent } from "./get-list/get-list.component";
import { ProcessComponent } from "./process/process.component";
import { SendApiComponent } from "./send-api/send-api.component";
import { CodemirrorModule } from '@ctrl/ngx-codemirror';

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: GetListComponent },
  { path: "process", component: ProcessComponent },
];
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(childRoutes),
    ComponentList,
    MaterialList,
    LayoutDirectiveModule, CodemirrorModule
  ],
  declarations: [GetListComponent, ProcessComponent, SendApiComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class APIModule { }
