import { RouterModule, Routes } from "@angular/router";

import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";

import { GetListPayrollBonusComponent } from "./get-list/get-list";
import { ComponentSelectAllowanceType } from "~/component/component-select";

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: GetListPayrollBonusComponent },
];
@NgModule({
  declarations: [GetListPayrollBonusComponent, ],
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
   
    ComponentSelectAllowanceType,
   
    ComponentSearchPersonnelModule,
  ],
})
export class PayrollBonusModule {}