import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentLabelModule, ComponentLoadingModule, HeaderMatModule } from "~/component";
import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from "@angular/material/card";
import { NgxQRCodeModule } from "@techiediaries/ngx-qrcode";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";

import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";

import { SelectAbsentComponentModule } from "~/component/component-select/select-absent/select-absent.module";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select/select-hrm-staff-id/select-hrm-staff-id.module";
import { ComponentSelectStatusdModule } from "~/component/component-select/select-status/select-status.module";
import { MatSelectModule } from "@angular/material/select";
import { MatFormFieldModule } from "@angular/material/form-field";


import { GetListConfrimLeaveComponent } from "./get-list/get-list.component";
import { ProcessConfirmLeave } from "./process/process.component";
import { ProcessConfirmRejectLeave } from "./process-reject/process-reject.component";
import { ComponentSelectViewModeModule } from "~/component/component-select/select-view-mode/select-view-mode.module";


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
  { path: "get-list", component: GetListConfrimLeaveComponent  },
];

@NgModule({
  declarations: [GetListConfrimLeaveComponent,ProcessConfirmLeave,ProcessConfirmRejectLeave],
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    materialList,
    componentList,
    SelectAbsentComponentModule,
    HeaderMatModule,
    ComponentSelectViewModeModule
],
})
export class ConfirmLeaveModule {}
