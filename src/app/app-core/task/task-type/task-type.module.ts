
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { MainComponent } from "./main/main.component";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

import {
  ComponentInputFileModule,
  ComponentInputModule,
} from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentButtonModule } from "~/component/button";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import {
  ComponentSelectPositionModule,
  ComponentSelectDepartmentModule,
} from "~/component/component-select";
import { HeaderMatModule } from "~/component/header-mat/header-mat.module";
import { MatCardModule } from "@angular/material/card";
import { MatIconModule } from "@angular/material/icon";
import { MatExpansionModule } from '@angular/material/expansion';


const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,

];

const materialList = [MatCardModule];

import { ProcessComponent } from "./process/process.component";


const childRoutes: Routes = [
  { path: "", redirectTo: "type-task" },
  { path: "type-task", component: MainComponent },
];


@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    componentList
  ],
  declarations: [MainComponent, ProcessComponent],
  entryComponents: [ProcessComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})

export class TaskTypeModule {}

