import { RouterModule, Routes } from "@angular/router";
import { Config_PositionAllowanceGetListComponent } from "./get-list/get-list.component";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { MatDialogModule } from "@angular/material/dialog";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatTooltipModule } from "@angular/material/tooltip";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { MainPositionAllowanceComponent } from "./main/main.component";
import { Config_PositionAllowanceProcess } from "./process/process";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatListModule } from "@angular/material/list";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { ComponentSelectPositionModule } from "~/component/component-select";

import { ComponentSelectAllowanceType } from "~/component/component-select/select-allowance-type/select-allowance-type";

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
  { path: "main", component: MainPositionAllowanceComponent },
];
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    ComponentTableModule,
    ComponentInputModule,
    ComponentButtonModule,
    MatCardModule,
    MatDialogModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule,
    ComponentLoadingModule,
    materialList,
    componentList,
    ComponentSelectPositionModule,
    
    ComponentSelectAllowanceType
  ],
  declarations: [
    Config_PositionAllowanceGetListComponent,
    MainPositionAllowanceComponent,
    Config_PositionAllowanceProcess,
  ],
  exports: [Config_PositionAllowanceGetListComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Config_Position_AllowanceModule {}
