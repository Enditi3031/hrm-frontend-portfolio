import { NgModule } from "@angular/core";
import { MatCardModule } from "@angular/material/card";
import { DepartmentGetListComponent } from "./get-list/get-list";
import { ComponentButtonModule } from "~/component/button";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ProcessComponent } from "./process/process.component";
import { ComponentTableModule } from "~/component/table";
import { ComponentInputModule } from "~/component/input";
import { MatDialogModule } from "@angular/material/dialog";
import { RouterModule, Routes } from "@angular/router";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentSelectDepartmentModule } from "~/component/component-select";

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
  
];

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: DepartmentGetListComponent },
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
  declarations: [DepartmentGetListComponent, ProcessComponent],
  schemas: [],
})
export class DepartmentModule {}
