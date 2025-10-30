import { CommonModule } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentButtonModule } from "~/component/button";
import {
  ComponentLabelModule,
  ComponentLoadingModule,
} from "~/component/index";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLoadingModule,
  ComponentLabelModule,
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
];

import { MatButtonModule } from "@angular/material/button";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatListModule } from "@angular/material/list";
import { MatMenuModule } from "@angular/material/menu";
import { GetListHrmComponent } from "./get-list/get-list.component";
import { ProcessConfigScreenComponent } from "./process/process.component";

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,

    materialList,
    componentList,
  ],
  declarations: [GetListHrmComponent, ProcessConfigScreenComponent],
  entryComponents: [ProcessConfigScreenComponent],
  exports: [GetListHrmComponent, ProcessConfigScreenComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ConfigScreenModule{}
