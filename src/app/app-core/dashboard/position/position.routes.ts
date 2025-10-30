
import { RouterModule, Routes } from "@angular/router";
import { PositionGetListComponent } from "./get-list/get-list";

import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { MatCardModule } from "@angular/material/card";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatDialogModule } from "@angular/material/dialog";
import { ProcessComponent } from "./process/process.component";
import { ComponentSelectAllowanceType, ComponentSelectPositionModule } from "~/component/component-select";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentSelectPositionModule,
  ComponentSelectAllowanceType,
];

const materialList = [
  MatCardModule,
  MatInputModule,
  MatIconModule,
  MatTooltipModule,
];

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: PositionGetListComponent },
];

@NgModule({
  imports: [
    CommonModule,
    materialList,
    componentList,
    TranslateModule,
    FormsModule,
    RouterModule.forChild(childRoutes),
    ReactiveFormsModule,
    MatDialogModule,
  ],
  declarations: [PositionGetListComponent, ProcessComponent],
})
export class PositionModule {}
