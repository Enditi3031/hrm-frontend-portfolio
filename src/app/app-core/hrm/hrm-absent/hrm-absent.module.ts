import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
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
import { GetListHrmAbsent } from "./get-list/get-list.component";
import { ProcessHrmAbsent } from "./process/process.component";
import { SelectAbsentComponentModule } from "~/component/component-select/select-absent/select-absent.module";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select/select-hrm-staff-id/select-hrm-staff-id.module";
import { ComponentSelectStatusdModule } from "~/component/component-select/select-status/select-status.module";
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
  ComponentSelectStatusdModule,
];

const materialList = [
  MatCardModule,
  MatInputModule,
  MatIconModule,
  MatTooltipModule,
  MatSelectModule,
  MatFormFieldModule
];

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: GetListHrmAbsent },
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
    NgxQRCodeModule,
    SelectAbsentComponentModule
    
  ],
  declarations: [GetListHrmAbsent,ProcessHrmAbsent],
  //exports: [ChangePasswordComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class hrmAbsentModule {}
