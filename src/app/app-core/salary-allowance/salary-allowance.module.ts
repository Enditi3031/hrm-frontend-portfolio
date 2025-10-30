import { RouterModule, Routes } from "@angular/router";
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentSearchPersonnelModule } from "~/component/component-search/search-personnel/search-personnel.module";
import { ComponentSelectAllowanceType } from "~/component/component-select";


const childRoutes: Routes = [
  { path: "", redirectTo: "allowance" },
  {
    path: "allowance",
    loadChildren: () =>
      import("./allowance/allowance.module").then((m) => m.AllowanceModule),
  },
  {
    path: "req-advance",
    loadChildren: () =>
      import("./req-advance/req-advance.module").then((m) => m.ReqAdvanceModule),
  },
  {
    path: "advance",
    loadChildren: () =>
      import("./advance/advance.module").then((m) => m.AdvanceModule),
  },
  {
    path: "salary-history",
    loadChildren: () =>
      import("./salary-history/salary-history.module").then((m) => m.SalaryHistoryModule),
  },
  {
    path: "staff-history",
    loadChildren: () =>
      import("./staff-salary/staff-salary.module").then((m) => m.StaffSalaryModule),
  }
];
@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    ComponentSelectAllowanceType,
    ComponentSearchPersonnelModule,
  ],
})
export class SalaryAllowanceModule {}
