import { NgModule } from "@angular/core";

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
import { TaxDeductionGetList } from "./get-list/get-list.component";
import { TaxDeductionProcess } from "./process/process.component";
const childRoutes: Routes = [
  { path: '', redirectTo: "get-list" },
  { path: "get-list", component: TaxDeductionGetList  },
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
  ],
  declarations: [TaxDeductionGetList,TaxDeductionProcess],
})
export class TaxDeductionModule {}
