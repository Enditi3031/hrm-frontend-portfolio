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
import { GetListAdvanceComponent } from "./get-list/get-list-advance.component";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ProcessAdvanceComponent } from "./process/process-advance.component";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";
import { MatDialogModule } from "@angular/material/dialog";

import { ProcessRejectComponent } from "./process/process-reject.component";
import { ProcessApproveComponent } from "./process/process-approve.component";
import { ComponentSelectViewModeModule } from "~/component/component-select/select-view-mode/select-view-mode.module";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLoadingModule,
  ComponentSelectHrmStaffIdModule,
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
    component: GetListAdvanceComponent,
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
    GetListAdvanceComponent,
    ProcessAdvanceComponent,
    ProcessRejectComponent,
    ProcessApproveComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AdvanceModule {}
