import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatTooltipModule } from "@angular/material/tooltip";
import { RouterModule, Routes } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentLabelModule, ComponentLoadingModule, HeaderMatModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ApproveLeaveGetList } from "./get-list/get-list.component";
import { ApproveLeaveProcess } from "./process/process.component";
import { SelectAbsentComponentModule } from "~/component/component-select/select-absent/select-absent.module";
import { ComponentSelectViewModeModule } from "~/component/component-select/select-view-mode/select-view-mode.module";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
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
  { path: "get-list", component: ApproveLeaveGetList },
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
    SelectAbsentComponentModule,
    HeaderMatModule,
    ComponentSelectViewModeModule
],
  declarations: [ApproveLeaveGetList,ApproveLeaveProcess],
})
export class ApproveLeaveModule {}
