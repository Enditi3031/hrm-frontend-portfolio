import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { CKEditorModule } from "ckeditor4-angular";
import { MatCardModule } from "@angular/material/card";
const materialList = [MatCardModule,MatExpansionModule,MatListModule];
import { ComponentInputModule } from "~/component/input";
import { ComponentButtonModule } from "~/component/button";
import { ComponentTableModule } from "~/component/table";
import {
  ComponentLoadingModule,
  ComponentLabelModule,
} from "~/component/index";
import { ComponentSelectLanguageModule } from "~/component/component-select";
const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLoadingModule,
  ComponentLabelModule,
];


import { GetListComponent } from "./get-list/get-list.component";
import { ProcessComponent } from "./process/process.component";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatListModule } from "@angular/material/list";

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list", pathMatch: "full" },
  { path: "get-list", component: GetListComponent },
  { path: "process", component: ProcessComponent }
];

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    CKEditorModule,
    materialList,
    componentList,
    ComponentSelectLanguageModule // Add it here
  ],
  declarations: [GetListComponent, ProcessComponent],
  entryComponents: [ProcessComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ConfigTemplateModule { }
