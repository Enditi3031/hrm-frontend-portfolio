import { CommonModule, registerLocaleData } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule, Routes } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentTableModule } from "~/component/table";
import { GetListHrmWorkShift } from "./get-list/get-list.component";
import { ProcessHrmWorkShift } from "./process/process.component";
import { ComponentInputModule } from "~/component/input";
import { ComponentButtonModule } from "~/component/button";
import { MatCardModule } from "@angular/material/card";
import { MatDialogModule } from "@angular/material/dialog";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatMenuModule } from "@angular/material/menu";
import { MatSelectModule } from "@angular/material/select";
import { MatFormFieldModule } from "@angular/material/form-field";
import { ComponentLoadingModule, HeaderMatModule } from "~/component";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";
import { ComponentSelectWorkTimeTypeModule } from "~/component/component-select/select-work-time-type/select-work-time-type.module";
import { CalendarDateFormatter, CalendarModule, DateAdapter } from "angular-calendar";
import { CalendarComponent } from "~/app-core/config/config-worktime-type/calendar/get-list/get-list.component";
import { adapterFactory } from "angular-calendar/date-adapters/date-fns";
import localeVi from '@angular/common/locales/vi';
const componentList = [
  ComponentTableModule,
  ComponentInputModule,
  ComponentButtonModule,
  ComponentLoadingModule,
  ComponentSelectHrmStaffIdModule,
  ComponentSelectWorkTimeTypeModule,
];
const materialList = [
  MatCardModule,
  MatDialogModule,
  MatInputModule,
  MatIconModule,
  MatTooltipModule,
  MatMenuModule,
  MatSelectModule,
  MatFormFieldModule,
];
const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: GetListHrmWorkShift },
];
registerLocaleData(localeVi);

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    componentList,
    materialList,
    HeaderMatModule,
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    }),
  ],
  providers: [
    {
      provide: CalendarDateFormatter,
      useClass: CalendarComponent,
    },
  ],
  declarations: [GetListHrmWorkShift, ProcessHrmWorkShift],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HrmWorkShiftModule {}
