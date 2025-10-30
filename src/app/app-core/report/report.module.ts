import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

const childRoutes: Routes = [
   { path: "", redirectTo: "payroll-bonus" },
  {
    path: "payroll-bonus",
    loadChildren: () =>
      import("./payroll-bonus/payroll-bonus.module").then((m) => m.PayrollBonusModule),
  },


];

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
  ],
  declarations: [],
  entryComponents: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ReportModule {}
