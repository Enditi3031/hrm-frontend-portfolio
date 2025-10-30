import { MatTooltipModule } from "@angular/material/tooltip";
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";

import { MatSortModule } from "@angular/material/sort";
import { MatTableModule } from "@angular/material/table";
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatDialogModule } from "@angular/material/dialog";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";

const materialList = [
  MatInputModule,
  MatSortModule,
  MatPaginatorModule,
  MatTableModule,
  MatDialogModule,
  MatIconModule,
  MatListModule,
  MatTooltipModule,
  MatCheckboxModule,
  MatMenuModule
];

import { ComponentInputModule } from "../input";
import { ComponentButtonModule } from "../button";
import {
  ComponentLabelModule,
  ComponentLoadingModule,
  FilterDateModule,
} from "../index";

const moduleList = [
  ComponentInputModule,
  ComponentButtonModule,
  ComponentLabelModule,
  FilterDateModule,
  ComponentLoadingModule,
];

import { ComponentTable } from "./table.component";
import { FormsModule } from "@angular/forms";
import { MatListModule } from "@angular/material/list";
import { ActionDirectiveModule } from "~/directive/action";
import { NumberDirectiveModule } from "~/directive/number";
import { CurrencyDirectiveModule } from "~/directive/currency";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { NgxQRCodeModule } from "@techiediaries/ngx-qrcode";
import { MatMenuModule } from "@angular/material/menu";

const componentList = [ComponentTable];

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ActionDirectiveModule,
    NumberDirectiveModule,
    CurrencyDirectiveModule,
    materialList,
    moduleList,
    NgxQRCodeModule,
  ],
  declarations: [componentList],
  exports: [componentList],
})
export class ComponentTableCheckinModule { }
