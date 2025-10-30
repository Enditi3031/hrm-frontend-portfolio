import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import {  StaffSalaryGetList } from "./get-list/get-list.component";

import { Routes } from "@angular/router";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from "@angular/material/card";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select/select-hrm-staff-id/select-hrm-staff-id.module";
import { ComponentSelectStatusdModule } from "~/component/component-select/select-status/select-status.module";
import { SelectConfigSalaryModule } from "~/component/component-select/select-config-salary/select-config-salary.module";
import { StaffSalaryProcess } from "./process/process.component";
import { MatTabsModule } from '@angular/material/tabs';
import { SalaryDetailsGetList } from "./get-list-salary-detail/get-list-salary-detail.component";
const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentSearchPersonnelModule,
  ComponentSelectHrmStaffIdModule,
  SelectConfigSalaryModule,
];

const materialList = [
  MatCardModule,
  MatInputModule,
  MatIconModule,
  MatTooltipModule,
  MatTabsModule
];
const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: StaffSalaryGetList },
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
  exports: [],
  declarations: [StaffSalaryGetList,StaffSalaryProcess,SalaryDetailsGetList],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class StaffSalaryModule {}
