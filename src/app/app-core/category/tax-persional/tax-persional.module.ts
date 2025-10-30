import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { TaxPersionalProcess } from "./process/process.component";
import { TaxPersionalGetList } from "./get-list/get-list.component";
import { RouterModule, Routes } from "@angular/router";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatDialogModule } from "@angular/material/dialog";
import { MatCardModule } from "@angular/material/card";
import { ComponentButtonModule } from "~/component/button";
import { ComponentLoadingModule } from "~/component";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { CommonModule } from "@angular/common";
import { DecimalServiceModule } from "~/services/format/decimal";
import { DecimalDirective } from "~/services/format/decimal/decimal.directive";
import { CurrencyDirectiveModule } from "~/directive/currency";
const childRoutes: Routes = [
  { path: '', redirectTo: "get-list" },
  { path: "get-list", component: TaxPersionalGetList },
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
    MatTooltipModule,
    CurrencyDirectiveModule
  ],
  declarations: [TaxPersionalGetList, TaxPersionalProcess ],
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class TaxPersionalModule {}
