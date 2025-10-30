import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatListModule } from "@angular/material/list";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { ComponentInputModule } from "~/component/input";
import { ComponentLoadingModule } from "~/component/index";
import { ProcessComponent } from "./process/process.component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentTableModule } from "~/component/table";
import { HeaderMatModule } from "~/component/header-mat/header-mat.module";
import { ComponentPermissionModule } from "~/project-component/permission-module/permission-module.module";

const materialList = [
  MatCardModule,
  MatCheckboxModule,
  MatExpansionModule,
  MatButtonModule,
  MatIconModule,
  MatListModule,
];

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLoadingModule,
  HeaderMatModule,
  ComponentPermissionModule,
];

const childRoutes: Routes = [
  { path: "", redirectTo: "process" },
  { path: "process", component: ProcessComponent },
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
  declarations: [ProcessComponent],
  entryComponents: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class PermissionAccountModule {}
