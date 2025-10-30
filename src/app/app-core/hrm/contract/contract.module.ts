import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";


import { RouterModule, Routes } from "@angular/router";
import { MatCardModule } from "@angular/material/card";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatMenuModule } from "@angular/material/menu";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatListModule } from "@angular/material/list";
import { MatButtonModule } from "@angular/material/button";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";
import { MainContractComponent } from "./main/main.component";
import { Hrm_ContractGetList } from "./get-list/get-list.component";
import { Hrm_ContractProcess } from "./process/process.component";
import { SelectContractTypeModule } from "~/component/component-select/select-contract-type/select-contract-type.module";
import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";

const materialList = [
  MatCardModule,
  MatInputModule,
  MatFormFieldModule,
  MatListModule,
  MatExpansionModule,
  MatButtonModule,
  MatMenuModule,
  MatIconModule,
];
const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
];

const childRoutes: Routes = [
  { path: "", redirectTo: "main" },
  { path: "main", component: MainContractComponent },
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
    ComponentSelectHrmStaffIdModule,
    SelectContractTypeModule,
    ComponentSearchPersonnelModule
  ],
  declarations: [Hrm_ContractProcess, Hrm_ContractGetList, MainContractComponent],
  exports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Hrm_ContractModule {}
