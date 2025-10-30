import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentTableModule } from "~/component/table";
import { ComponentInputModule } from "~/component/input";
import { ComponentButtonModule } from "~/component/button";
import { MatCardModule } from "@angular/material/card";
import { MatDialogModule } from "@angular/material/dialog";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";

import { ConfigScaleSalary_Process } from "./process/process.component";
import { ComponentLoadingModule } from "~/component";
import { ConfigScaleSalary_GetListComponent } from "./get-list/get-list.component";

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: ConfigScaleSalary_GetListComponent },
  //{ path: "process", component: ProcessComponent },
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
    ComponentLoadingModule,
    MatCardModule,
    MatDialogModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule
  ],
  declarations: [ConfigScaleSalary_GetListComponent,ConfigScaleSalary_Process],
  //entryComponents: [SendMailComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Config_ScaleSalaryModule {}
