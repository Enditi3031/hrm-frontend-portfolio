import { CommonModule } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { MatDialogModule } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatListModule } from "@angular/material/list";
import { MatMenuModule } from "@angular/material/menu";
import { MatSelectModule } from "@angular/material/select";
import { MatTooltipModule } from "@angular/material/tooltip";
import { RouterModule, Routes } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentLoadingModule, HeaderMatModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";
import { ComponentSelectWorkTimeTypeModule } from "~/component/component-select/select-work-time-type/select-work-time-type.module";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { GetListOverTimeComponent } from "./get-list/get-list.component";
import { Create_OverTime_Component } from "./create_overtime/create-overtime.component";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { SelectOvertimeTypeModule } from "~/component/component-select/select-overtime-type/select-overtime-type.module";
import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";
import { ProcessOverTimeComponent } from "./process/process.component";
const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: GetListOverTimeComponent },
  { path: "insert", component: Create_OverTime_Component },
];
@NgModule({
    imports: [
        CommonModule,
        TranslateModule,
        RouterModule.forChild(childRoutes),
        FormsModule,
        ReactiveFormsModule,
        ComponentSelectWorkTimeTypeModule,
        ComponentTableModule,
        ComponentInputModule,
        ComponentButtonModule,
        MatCardModule,
        MatDialogModule,
        MatInputModule,
        MatIconModule,
        MatTooltipModule,
        MatMenuModule,
        MatSelectModule,
        MatFormFieldModule,
        MatListModule,
        MatCheckboxModule,
        ComponentLoadingModule,
        ComponentSelectHrmStaffIdModule,
        HeaderMatModule,
        SelectOvertimeTypeModule,
        ComponentSearchPersonnelModule
      ],
    declarations:[GetListOverTimeComponent,Create_OverTime_Component,ProcessOverTimeComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],

})
export class WorkOverTimeModule{}