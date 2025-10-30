import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { RouterModule, Routes } from "@angular/router";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatStepperModule } from "@angular/material/stepper";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { MatChipsModule } from "@angular/material/chips";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatProgressBarModule } from "@angular/material/progress-bar";

const materialList = [
  MatCardModule,
  MatInputModule,
  MatIconModule,
  MatFormFieldModule,
  MatStepperModule,
  MatButtonModule,
  FormsModule,
  ReactiveFormsModule,
  MatChipsModule,
  MatTooltipModule,
  MatProgressBarModule,
];

import { ComponentInputFileModule, ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentButtonModule } from "~/component/button";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { ComponentSelectPositionModule, ComponentSelectDepartmentModule } from "~/component/component-select";
import { HeaderMatModule } from "~/component/header-mat/header-mat.module";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentSelectDepartmentModule,
  ComponentSelectPositionModule,
  SelectBankComponentModule,
  HeaderMatModule,
];

import { ProcessComponent } from "./process/process.component";
import { GetListComponent } from "./get-list/get-list.component";
import { PrintComponent } from './print/print.component';
import { SelectBankComponentModule } from "~/component/component-select/select-bank/select-bank.module";

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: GetListComponent },
  { path: "insert", component: ProcessComponent },
  { path: "update", component: ProcessComponent },
  {path:"view",
    loadChildren:() =>import("./view/view.module").then((m)=> m.viewModule)
  }
];

@NgModule({
  declarations: [
    GetListComponent,
    ProcessComponent,
    PrintComponent,
  ],
  exports: [GetListComponent],
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    materialList,
    componentList,
    ComponentInputFileModule
  ],

})
export class StaffModule { }
