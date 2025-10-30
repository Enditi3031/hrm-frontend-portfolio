import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { ComponentInputModule } from "~/component/input";
import { ComponentButtonModule } from "~/component/button";
import { ComponentTableModule } from "~/component/table";
import {
  ComponentLoadingModule,
  ComponentLabelModule,
} from "~/component/index";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLoadingModule,
  ComponentLabelModule,
  ComponentEmtyDataModule,
  ComponentModuleListModule,
];
const materialList = [
  MatCardModule,
  MatInputModule,
  MatFormFieldModule,
  MatListModule,
  MatExpansionModule,
  MatButtonModule,
  MatMenuModule,
  MatIconModule,
  MatChipsModule,
  MatRadioModule,
  MatCheckboxModule,
];

import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatListModule } from "@angular/material/list";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { MatIconModule } from "@angular/material/icon";
import { MatChipsModule } from "@angular/material/chips";
import { MatRadioModule } from "@angular/material/radio";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { ComponentEmtyDataModule } from "~/component/emty-data/emty-data.module";
import { ComponentModuleListModule } from "~/project-component/list-module/list-module.module";
import { ConfigScreenModule } from "../config-screen/config-screen.module";
import { GetListConfigScreenBrainComponent } from "./main/main.component";

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    ConfigScreenModule,

    materialList,
    componentList,
  ],
  declarations: [GetListConfigScreenBrainComponent],
  entryComponents: [],
  exports: [GetListConfigScreenBrainComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ConfigScreenBrainModule {}
