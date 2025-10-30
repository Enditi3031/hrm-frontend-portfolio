import { RouterModule, Routes } from "@angular/router";
import { GetListHrmAllowanceComponent } from "./get-list/get-list";
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";

import { ProcessHrmAllowanceComponent } from "./process/process";
import { ComponentButtonModule } from "~/component/button";
import { MatCardModule } from "@angular/material/card";
import { ComponentTableModule } from "~/component/table";
import { ComponentInputModule } from "~/component/input";
import { SelectCheckboxAllowanceModule } from "~/component/component-select/select-checkbox-allowance/select-checkbox.module";
import { ComponentSelectAllowanceType } from "~/component/component-select";

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: GetListHrmAllowanceComponent },
];
@NgModule({
  declarations: [GetListHrmAllowanceComponent,ProcessHrmAllowanceComponent],
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    ComponentSelectAllowanceType,
    ComponentButtonModule,
    ComponentSearchPersonnelModule,
    ComponentTableModule,
    ComponentInputModule,
    SelectCheckboxAllowanceModule
  ],
})
export class AllowanceModule {}