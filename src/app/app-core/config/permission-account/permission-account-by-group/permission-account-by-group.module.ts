import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { MatListModule } from "@angular/material/list";
import { MatIconModule } from "@angular/material/icon";

import { GetListComponent } from "./get-list/get-list.component";
import { RouterModule, Routes } from "@angular/router";
import { MainComponent } from "./main/main.component";

import { GetListGroupComponent } from "./get-list-group/get-list-group.component";
import { ProcessComponent } from "./process/process.component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import {
  ComponentLabelModule,
  ComponentLoadingModule,
  HeaderMatModule,
} from "~/component";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { ConfigTeamModule } from "~/app-core/hrm/app_module/config-team/team.module";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  HeaderMatModule,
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

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: MainComponent },
];
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(childRoutes),
    materialList,
    componentList,
    ConfigTeamModule,
  ],
  declarations: [
    MainComponent,
    GetListComponent,
    ProcessComponent,
    GetListGroupComponent,
  ],
  exports: [GetListComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class PmsAccountByGroupModule {}
