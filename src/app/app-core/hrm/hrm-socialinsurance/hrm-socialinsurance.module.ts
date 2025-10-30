import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { Routes } from "@angular/router";
import { HrmSocialInsuranceGetList } from "./get-list/get-list.component";
import { HrmSocialInsuranceProcess } from "./process/process.component";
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
import { NgxQRCodeModule } from "@techiediaries/ngx-qrcode";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";

import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";
import { SelectAbsentComponentModule } from "~/component/component-select/select-absent/select-absent.module";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select/select-hrm-staff-id/select-hrm-staff-id.module";
import { ComponentSelectStatusdModule } from "~/component/component-select/select-status/select-status.module";
import { SelectInsuranceComponentModule } from "~/component/component-select/select-config-insurance/select-config-insurance.module";
import { MainComponent } from "./main/main.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatListModule } from "@angular/material/list";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentSearchPersonnelModule,
  ComponentSelectHrmStaffIdModule,
  ComponentSelectStatusdModule,
];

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
    SelectInsuranceComponentModule
  ],
  exports: [],
  declarations: [HrmSocialInsuranceGetList, HrmSocialInsuranceProcess,MainComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HrmSocialInsuranceModule {}
