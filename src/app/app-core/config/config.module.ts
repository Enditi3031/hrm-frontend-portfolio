import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";

const childRoutes: Routes = [
  { path: "", redirectTo: "processor" },
  {
    path: "app",
    loadChildren: () =>
      import("./config-app/config-app.module").then((m) => m.configAppModule),
  },
  {
    path: "bank",
    loadChildren: () =>
      import("./config-bank/config-bank.module").then(
        (m) => m.ConfigBankModule
      ),
  },
  {
    path: "absent",
    loadChildren: () =>
      import("./config-absent/config-absent.module").then(
        (m) => m.ConfigAbsentModule
      ),
  },
  {
    path: "discipline",
    loadChildren: () =>
      import("./config-discipline/config-discipline.routes").then(
        (m) => m.ConfigDisciplineModule
      ),
  },
  {
    path: "config-contract",
    loadChildren: () =>
      import("./config-contract/config-contract.module").then(
        (m) => m.Config_ContractModule
      ),
  },
  {
    path: "config-salary",
    loadChildren: () =>
      import("./config-salary/config-salary.module").then(
        (m) => m.ConfigSalaryModule
      ),
  },
  {
    path: "config-allowance",
    loadChildren: () =>
      import("./config-allowance/config-allowance.module").then(
        (m) => m.ConfigAllowanceModule
      ),
  },
  {
    path: "config-device",
    loadChildren: () =>
      import("./config-device/config-device.module").then(
        (m) => m.ConfigDeviceModule
      ),
  },
  {
    path: "work-time-type",
    loadChildren: () =>
      import("./config-worktime-type/config-worktime-type.module").then(
        (m) => m.ConfigWorkTimeModule
      ),
  },
  {
    path: "work-shift",
    loadChildren: () =>
      import(
        "./config-calendar-work-shift/config-calendar-work-shift.module"
      ).then((m) => m.ConfigCalendarWorkShiftModule),
  },




  {
    path: "template",
    loadChildren: () =>
      import("./config-template/config-template.module").then(
        (m) => m.ConfigTemplateModule
      ),
  },
  {
    path: "config-smtp",
    loadChildren: () =>
      import("./config-smtp/config-smtp.module").then(
        (m) => m.ConfigSMTPModule
      ),
  },
  {
    path: "dayoffweek",
    loadChildren: () =>
      import("./config-day-of-week/config-day-of-week.module").then(
        (m) => m.ConfigDayOffWeekModule
      ),
  },
  {
    path: "account",
    loadChildren: () =>
      import("./account/account.module").then((m) => m.ConfigAccountModule),
  },
  {
    path: "pms-account",
    loadChildren: () =>
      import("./permission-account/permission-account.module").then(
        (m) => m.PermissionAccountModule
      ),
  },
  {
    path: "permission",
    loadChildren: () =>
      import("./config-permission/config-permission.module").then(
        (m) => m.ConfigPermissionModule
      ),
  },
];
@NgModule({
  imports: [CommonModule, TranslateModule, RouterModule.forChild(childRoutes)],
  entryComponents: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ConfigModule {}
