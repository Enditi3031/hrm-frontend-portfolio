import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ConfigCalendarWorkShiftGetList } from "./get-list/get-list.component";
import { ConfigCalendarWorkShiftProcess } from "./process/process.component";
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
import { ComponentSelectWorkTimeTypeModule } from "~/component/component-select/select-work-time-type/select-work-time-type.module";
import { ComponentLoadingModule, HeaderMatModule } from "~/component";
import { ChangeStaffComponent } from "./change-staff/change-staff.component";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";
import { MatMenuModule } from "@angular/material/menu";
import { MatSelectModule } from "@angular/material/select";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatListModule } from "@angular/material/list";
const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: ConfigCalendarWorkShiftGetList },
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
    ComponentLoadingModule,
    ComponentSelectHrmStaffIdModule,
    HeaderMatModule
  ],
  declarations: [
    ConfigCalendarWorkShiftGetList,
    ConfigCalendarWorkShiftProcess,
    ChangeStaffComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ConfigCalendarWorkShiftModule {}
