import { NgModule } from "@angular/core";
import { WorkHistoryProcess } from "./process/process.component";
import { WorkHistoryGetList } from "./get-list/get-list.component";
import { RouterModule, Routes } from "@angular/router";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentLabelModule, ComponentLoadingModule, HeaderMatModule } from "~/component";
import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";
import { SelectConfigSalaryModule } from "~/component/component-select/select-config-salary/select-config-salary.module";
import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatSelectModule } from "@angular/material/select";
import { MatFormFieldModule } from "@angular/material/form-field";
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
  MatSelectModule,
  MatFormFieldModule,
];
const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: WorkHistoryGetList },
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
    HeaderMatModule
  ],
  declarations: [WorkHistoryProcess, WorkHistoryGetList],
})
export class WorkHistoryModule {}
