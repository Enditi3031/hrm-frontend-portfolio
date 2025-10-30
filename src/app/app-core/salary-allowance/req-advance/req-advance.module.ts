import { path } from "@amcharts/amcharts4/core";
import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatNativeDateModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatDialogModule } from "@angular/material/dialog";
import { MatInputModule } from "@angular/material/input";
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatSortModule } from "@angular/material/sort";
import { MatTableModule } from "@angular/material/table";
import { RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import {
  ComponentLabelModule,
  ComponentLoadingModule,
  HeaderMatModule,
} from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { GetListReqAdvance } from "./get-list/get-list";
import { MatSelectModule } from "@angular/material/select";
import { ReqAdvanceProcess } from "./process/process";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ComponentSelectViewModeModule } from "~/component/component-select/select-view-mode/select-view-mode.module";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentSelectHrmStaffIdModule,
];

const materialList = [
  MatCardModule,
  MatInputModule,
  MatButtonModule,
  MatTableModule,
  MatPaginatorModule,
  MatSortModule,
  MatDialogModule,
  MatDatepickerModule,
  MatNativeDateModule,
  MatSelectModule,
  MatTooltipModule
];

const childRoutes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: GetListReqAdvance },
];

@NgModule({
  imports: [
    materialList,
    componentList,
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    HeaderMatModule,
    ComponentSelectViewModeModule
],
  declarations: [GetListReqAdvance, ReqAdvanceProcess],
})
export class ReqAdvanceModule {}
