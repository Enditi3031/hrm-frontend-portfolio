import { CommonModule } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule, Routes } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { NgxQRCodeModule } from "@techiediaries/ngx-qrcode";
import { SelectAbsentComponentModule } from "~/component/component-select/select-absent/select-absent.module";

const childRoutes: Routes = [
  { path: "", redirectTo: "allowance" },
  {
    path: "allowance",
    loadChildren: () =>
      import("./allowance/allowance.module").then(
        (m) => m.Config_AllowanceModule
      ),
  },
  {
    path: "insurance",
    loadChildren: () =>
      import("./insurance/insurance.module").then((m) => m.InsuranceModule),
  },
  {
    path: "absent",
    loadChildren: () =>
      import("./absent/absent.module").then((m) => m.ConfigAbsent_Module),
  },
  {
    path: "contract",
    loadChildren: () =>
      import("./contract/contract.module").then((m) => m.ConfigContract_Module),
  },
  {
    path: "scale-salary",
    loadChildren: () =>
      import("./scale-salary/scale-salary.module").then(
        (m) => m.Config_ScaleSalaryModule
      ),
  },
  {
    path: "tax-persional",
    loadChildren: () =>
      import("./tax-persional/tax-persional.module").then(
        (m) => m.TaxPersionalModule
      ),
  },
  {
    path: "tax-deducted",
    loadChildren: () =>
      import("./tax-deduction/tax-deduction.module").then(
        (m) => m.TaxDeductionModule
      ),
  },
  {
    path: "position-allowance",
    loadChildren: () =>
      import("./position-allowance/position-allowance.module").then(
        (m) => m.Config_Position_AllowanceModule
      ),
  },
];

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,

    NgxQRCodeModule,
    SelectAbsentComponentModule,
  ],
  declarations: [],

  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CategoryModule {}
