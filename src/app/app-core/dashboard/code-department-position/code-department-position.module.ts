import { RouterModule, Routes } from "@angular/router";
import { CodeDepartmentPosition } from "./get-list/get-list";
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatDialogModule } from "@angular/material/dialog";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentButtonModule } from "~/component/button";
import { MatCardModule } from "@angular/material/card";
import { ComponentTableModule } from "~/component/table";



const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: CodeDepartmentPosition },
];
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    RouterModule.forChild(childRoutes),
    ReactiveFormsModule,
    MatDialogModule,
    ComponentButtonModule,
    ComponentTableModule,
    MatCardModule
],
  declarations: [CodeDepartmentPosition],
  schemas: [],
})
export class CodeDepartmentPositionModule {}