import { path } from "@amcharts/amcharts4/core";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";
import { ComponentSelectStatusdModule } from "~/component/component-select/select-status/select-status.module";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { GetListHrmDiscipline } from "./get-list/get-list.component";
import { RouterModule, Routes } from "@angular/router";
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgxQRCodeModule } from "@techiediaries/ngx-qrcode";
import { SelectAbsentComponentModule } from "~/component/component-select/select-absent/select-absent.module";
import { ProcessHrmDiscipline } from "./process/process.component";
import { ComponentSelectDisciplineModule } from "~/component/component-select/select-discipline/select-discipline.module";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentSearchPersonnelModule,
  ComponentSelectHrmStaffIdModule,
  ComponentSelectStatusdModule,
  ComponentSelectDisciplineModule,
];

const materialList = [
  MatCardModule,
  MatInputModule,
  MatIconModule,
  MatTooltipModule,
  MatSelectModule,
  MatFormFieldModule,
];

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: GetListHrmDiscipline },
];

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    materialList,
    componentList,
    NgxQRCodeModule,
    SelectAbsentComponentModule,
  ],
  declarations: [GetListHrmDiscipline, ProcessHrmDiscipline ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HrmDisciplineModule {}
