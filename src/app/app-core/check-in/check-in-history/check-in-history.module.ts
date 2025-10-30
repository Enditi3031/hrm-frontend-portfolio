
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";

import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from "@angular/material/card";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";

import { ProcessComponent } from "./process/process.component";
import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";
import { WorktimeStaffHistoryComponent } from "./get-list/get-list";
import { CalendarModule, DateAdapter } from "angular-calendar";
import { MatDialogModule } from "@angular/material/dialog";
import { adapterFactory } from "angular-calendar/date-adapters/date-fns";
import { ComponentSelectViewModeModule } from "~/component/component-select/select-view-mode/select-view-mode.module";
import { ComponentSelectDateModule } from "~/component/component-select/select-date/select-date.module";
import { ComponentTableCheckinModule } from "~/component/table-checkin";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentSearchPersonnelModule,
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
    component: WorktimeStaffHistoryComponent,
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
    ComponentSelectViewModeModule,
    ComponentSelectDateModule
],
  declarations: [WorktimeStaffHistoryComponent, ProcessComponent],
  schemas: [],
})
export class CheckInHistoryModule {}


