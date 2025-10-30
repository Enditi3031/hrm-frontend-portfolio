import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatTooltipModule } from "@angular/material/tooltip";
import { Routes, RouterModule } from "@angular/router";
import { ComponentLoadingModule, HeaderMatModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";

import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";
import { MatDialogModule } from "@angular/material/dialog";
import { ComponentSelectStatusdModule } from "~/component/component-select/select-status/select-status.module";

import { GetListComfirmAdvanceComponent } from "./get-list/get-list.component";
import { ProcessConfirmAdvanceComponent } from "./process/process.component";
import { ProcessConfirmRejectComponent } from "./process/process-reject.component";
import { ProcessComfirmApproveComponent } from "./process/process-approve.component";
import { ComponentSelectViewModeModule } from "~/component/component-select/select-view-mode/select-view-mode.module";


const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLoadingModule,
  ComponentSelectHrmStaffIdModule,
  ComponentSelectStatusdModule,
   ComponentSelectViewModeModule
];

const materialList = [
  MatCardModule,
  MatInputModule,
  MatIconModule,
  MatTooltipModule,
  MatSelectModule,
  MatFormFieldModule,
  HeaderMatModule,
];

const childRoutes: Routes = [
  {
    path: "",
    redirectTo: "get-list",
  },
  {
    path: "get-list",
    component: GetListComfirmAdvanceComponent,
  },
];

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    ...materialList,
    ...componentList,
    MatDialogModule,
  ],
  declarations: [
    GetListComfirmAdvanceComponent,
    ProcessConfirmAdvanceComponent,
    ProcessConfirmRejectComponent,
    ProcessComfirmApproveComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ComfirmAdvanceModule {}
