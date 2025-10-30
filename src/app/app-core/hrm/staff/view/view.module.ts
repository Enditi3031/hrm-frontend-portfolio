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
import { SocialinsuranceModule } from "./ui/socialinsurance/socialinsurance.module";
import { SalaryHrmModule } from "./ui/salary/salary.module";
import { Work_HistoryModule } from "./ui/work-history/work-history.module";
import { DependentsHrmModule } from "./ui/dependents/depentdents.module";
import { ContractHrmModule } from "./ui/contract/contract.module";
import { CertificateHrmModule } from "./ui/certificate/certificate.module";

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
  MatExpansionModule
];

const childRoutes: Routes = [
  { path: "", redirectTo: "main" },
  {
    path: "main",
    component: MainComponent,
  },
];
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    componentList,
    SocialinsuranceModule,
    SalaryHrmModule,
    Work_HistoryModule,
    DependentsHrmModule,
    ContractHrmModule,
    CertificateHrmModule
  ],
  declarations: [MainComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class viewModule {}
