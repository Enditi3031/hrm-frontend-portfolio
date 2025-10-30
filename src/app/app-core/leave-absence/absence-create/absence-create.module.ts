
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatTooltipModule } from "@angular/material/tooltip";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentLabelModule, ComponentLoadingModule, HeaderMatModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { SelectAbsentComponentModule } from "~/component/component-select/select-absent/select-absent.module";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";

import {  AbsenceCreateComponent } from "./absence-create.component";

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
  { path: "", redirectTo: "absence-create" },
  { path: "absence-create", component: AbsenceCreateComponent },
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
    HeaderMatModule
  ],
  declarations: [AbsenceCreateComponent],
})
export class AbsenceCreateModule {}