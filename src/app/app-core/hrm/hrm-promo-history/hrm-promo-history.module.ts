import { path } from "@amcharts/amcharts4/core";
import { CommonModule } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatTooltipModule } from "@angular/material/tooltip";
import { RouterModule, Routes } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { NgxQRCodeModule } from "@techiediaries/ngx-qrcode";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";
import { ComponentSelectHrmStaffIdModule, ComponentSelectPositionModule } from "~/component/component-select";
import { SelectAbsentComponentModule } from "~/component/component-select/select-absent/select-absent.module";
import { ComponentSelectDisciplineModule } from "~/component/component-select/select-discipline/select-discipline.module";
import { ComponentSelectStatusdModule } from "~/component/component-select/select-status/select-status.module";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { GetListPromoHistoryComponent } from "./get-list/get-list.component";
import { ProcessPromoHistory } from "./process/process.component";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentSearchPersonnelModule,
  ComponentSelectHrmStaffIdModule,
  ComponentSelectStatusdModule,
  ComponentSelectPositionModule,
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
  { path: "get-list", component: GetListPromoHistoryComponent },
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
    ComponentSelectPositionModule
],
  declarations: [GetListPromoHistoryComponent, ProcessPromoHistory],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HrmPromotionHistoryModule {}
