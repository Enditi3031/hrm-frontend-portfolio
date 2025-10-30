import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { Config_ContractGetList } from "./get-list/get-list.component";
import { ConfigContractProcess } from "./process/process.component";
import { RouterModule, Routes } from "@angular/router";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentTableModule } from "~/component/table";
import { ComponentInputModule } from "~/component/input";
import { ComponentButtonModule } from "~/component/button";
import { MatCardModule } from "@angular/material/card";
import { MatDialogModule } from "@angular/material/dialog";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ComponentLoadingModule } from "~/component";
import { ComponentSelectTypeContracdModule } from "~/component/component-select/select-type-contract/select-type-contract.module";
const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: Config_ContractGetList },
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
    MatCardModule,
    MatDialogModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule,
    ComponentLoadingModule,
    ComponentSelectTypeContracdModule
  ],
  declarations: [Config_ContractGetList, ConfigContractProcess],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Config_ContractModule {}
