import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { WorktimeStaffComponent } from "./get-list/get-list";
import { CommonModule } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { TranslateModule } from "@ngx-translate/core";
import { MatIconModule } from "@angular/material/icon";
import { ComponentTableModule } from "~/component/table";
import { CalendarModule, DateAdapter } from "angular-calendar";
import { adapterFactory } from "angular-calendar/date-adapters/date-fns";
import { ProcessComponent } from "./process/process.component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { MatInputModule } from "@angular/material/input";
import { MatTooltipModule } from "@angular/material/tooltip";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatDialogModule } from "@angular/material/dialog";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";
import { ComponentSelectWorkTimeTypeModule } from "~/component/component-select/select-work-time-type/select-work-time-type.module";
import { ComponentTableCheckinModule } from "~/component/table-checkin";
import { MatSelectModule } from "@angular/material/select";
import { ComponentSelectViewModeModule } from "~/component/component-select/select-view-mode/select-view-mode.module";
import {ComponentSelectDateModule} from "~/component/component-select/select-date/select-date.module"

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentTableCheckinModule
];

const materialList = [
  MatCardModule,
  MatInputModule,
  MatIconModule,
  MatTooltipModule,
];

const childRoutes: Routes = [
  {
    path: "",
    redirectTo: "get-list",
  },
  {
    path: "get-list",
    component: WorktimeStaffComponent,
  },
];
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    materialList,
    componentList,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    CalendarModule.forRoot({
        provide: DateAdapter,
        useFactory: adapterFactory,
    }),
    ComponentSelectHrmStaffIdModule,
    MatDatepickerModule,
    ComponentSearchPersonnelModule,
    ComponentSelectWorkTimeTypeModule,
    MatSelectModule,
    ComponentSelectViewModeModule,
    ComponentSelectDateModule
],
  declarations: [WorktimeStaffComponent, ProcessComponent],
  schemas: [],
})
export class CheckInDailyModule {}
