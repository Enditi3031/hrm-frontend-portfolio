import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";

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

import {
  ComponentInputFileModule,
  ComponentInputModule,
} from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentButtonModule } from "~/component/button";
import {
  ComponentLabelModule,
  ComponentLoadingModule,
  HeaderMatModule,
} from "~/component";
import {
  ComponentSelectPositionModule,
  ComponentSelectDepartmentModule,
} from "~/component/component-select";
import { GetListCertificateByStaff } from "./get-list/get-list.component";




const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentSelectDepartmentModule,
  ComponentSelectPositionModule,
  
  HeaderMatModule,
  MatCardModule,
  MatIconModule,
];
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    componentList,
  ],
  declarations: [GetListCertificateByStaff],
  exports: [GetListCertificateByStaff],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CertificateHrmModule {}
