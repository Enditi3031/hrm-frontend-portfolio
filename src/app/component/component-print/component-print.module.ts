import { ComponentSelectTemplatePrintModule } from "./../../project-component/select-template-print/select-template-print.module";
import {
  CUSTOM_ELEMENTS_SCHEMA,
  NO_ERRORS_SCHEMA,
  NgModule,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { ComponentPrintComponent } from "./component-print.component";
import { MatCardModule } from "@angular/material/card";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentButtonModule } from "../button";
import { HeaderMatModule } from "../header-mat/header-mat.module";
import { MatDialogModule } from "@angular/material/dialog";
import { ComponentPrintCardComponent } from "./component-print-card/component-print-card.component";
import { ComponentPrintArrayComponent } from "./component-print-array/component-print-array.component";
import { NgxQRCodeModule } from "@techiediaries/ngx-qrcode";
import { PrintQuotationComponent } from "./print-quotation/print-quotation.component";
import { NgxBarcodeModule } from "ngx-barcode";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { ComponentSelectLanguageModule } from "../component-select";

@NgModule({
  declarations: [
    ComponentPrintComponent,
    ComponentPrintCardComponent,
    ComponentPrintArrayComponent,
    PrintQuotationComponent,
  ],
  imports: [
    CommonModule,
    MatCardModule,
    MatDialogModule,
    ReactiveFormsModule,
    TranslateModule,
    FormsModule,
    ComponentButtonModule,
    ComponentSelectTemplatePrintModule,
    ComponentSelectLanguageModule,
    HeaderMatModule,
    NgxQRCodeModule,
    NgxBarcodeModule,
    MatCheckboxModule
  ],
  exports: [
    ComponentPrintComponent,
    ComponentPrintCardComponent,
    ComponentPrintArrayComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
})
export class ComponentPrintModule {}
