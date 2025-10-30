import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule
];

import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatChipsModule } from '@angular/material/chips';

const materialList = [
  MatCardModule,
  MatButtonModule,
  MatIconModule,
  MatChipsModule
];

import { GetListComponent } from "./get-list/get-list.component";
import { ProcessComponent } from "./process/process.component";

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList,
    componentList,
  ],
  declarations: [GetListComponent, ProcessComponent],
  exports: [GetListComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class PermissionModule { }