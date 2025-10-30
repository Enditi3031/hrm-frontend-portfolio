import { NgModule } from "@angular/core";

import { MainGetListComponent } from "./get-list/get-list";
import { ComponentButtonModule } from "~/component/button";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentTableModule } from "~/component/table";
import { ComponentInputModule } from "~/component/input";
import { RouterModule, Routes } from "@angular/router";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { MatInputModule } from "@angular/material/input";
import { MatTooltipModule } from "@angular/material/tooltip";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentSelectDepartmentModule } from "~/component/component-select";
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatDialogModule } from '@angular/material/dialog';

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
  MatButtonModule,
  MatTableModule,
  
];

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: MainGetListComponent },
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
    ComponentSelectDepartmentModule
],
  declarations: [MainGetListComponent],
  schemas: [],
})
export class DashboardMainComponent {}
