import { CommonModule } from "@angular/common";
import { RouterModule, Routes } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { NgModule } from "@angular/core";
import { MatCardModule } from "@angular/material/card";

const childRoutes: Routes = [
  { path: "", redirectTo: "check-in-hik" },
  {
    path: "check-in-hik",
    loadChildren: () =>
      import("./check-in-hik/check-in-hik.module").then(
        (m) => m.CheckInHikModule
      ),
  },
  {
    path: "check-in-daily",
    loadChildren: () =>
      import("./check-in-daily/check-in-daily.module").then(
        (m) => m.CheckInDailyModule
      ),
  },
  {
    path: "history-worktime",
    loadChildren: () =>
      import("./check-in-history/check-in-history.module").then(
        (m) => m.CheckInHistoryModule
      ),
  },

  {
    path: "late-early",
    loadChildren: () =>
      import("./late-early-request/late-early-request.module").then(
        (m) => m.LateEarlyRequestModule
      ),
  },

  {
    path: "Calendar",
    loadChildren: () =>
      import("./calendar/calendar.module").then((m) => m.CalendarModule),
  },
  {
    path: "work-time",
    loadChildren: () =>
      import("./work-time-type/work-time-type.module").then(
        (m) => m.WorkTimeTypeModule
      ),
  },
  {
    path:"calendar-over-time",
    loadChildren: () =>
      import("./work-overtime/work-overtime.module").then(
        (m) => m.WorkOverTimeModule
      ),
  },
  
];
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    MatCardModule,
  ],
  declarations: [],
  schemas: [],
})
export class CheckInModule {}
