import { CommonModule } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";

const childRoutes: Routes = [
   { path: "", redirectTo: "staff" },
   {
      path: "account",
      loadChildren: () =>
         import("./account/account.module").then((m) => m.hrmAccountModule),
   },
   {
      path: "pms-account",
      loadChildren: () =>
         import("./permission-account/permission-account.module").then(
            (m) => m.PermissionAccountModule
         ),
   },
   // {
   //    path: "",
   //    loadChildren: () =>
   //       import("./screen/screen.module").then((m) => m.ScreenModule),
   // },
   {
      path: "staff",
      loadChildren: () =>
         import("./staff/staff.module").then((m) => m.StaffModule),
   },
   // {
   //    path: "config-number-year",
   //    loadChildren: () =>
   //       import("./config-number-year/config-number-year.module").then(
   //          (m) => m.NumberYearModule
   //       ),
   // },
   
   {
      path: "permission",
      loadChildren: () =>
        import("./hrm-permission/hrm-permission.module").then(
          (m) => m.HrmPermissionModule
        ),
    },
    {
      path: "absent",
      loadChildren: () =>
        import("./hrm-absent/hrm-absent.module").then(
          (m) => m.hrmAbsentModule
        ),
    },
    {
      path: "discipline",
      loadChildren: () =>
         import("./hrm-discipline/hrm-discipline.module").then((m) => m.HrmDisciplineModule)
    },
    {
      path:"social-insurance",
      loadChildren:() =>
         import("./hrm-socialinsurance/hrm-socialinsurance.module").then((m) => m.HrmSocialInsuranceModule)
    },
   //  {
   //    path:"salary",
   //    loadChildren:() =>
   //       import("./hrm-salary/hrm-salary.module").then((m) => m.HrmSalaryModule)
   //  },
    {
      path:"dependent",
      loadChildren:() =>
         import("./hrm-dependent/hrm-dependent.module").then((m) => m.Hrm_DependentModule)
    },
    {
      path:"contract",
      loadChildren:() =>
         import("./contract/contract.module").then((m) => m.Hrm_ContractModule)
    },
    {
      path: "certificate",
      loadChildren: () =>
        import("./certificate/certificate.module").then((m) => m.CertificateModule),
    },
    {
      path:"work-shift",
      loadChildren: () =>
         import("./hrm-work-shift/hrm-work-shift.module").then((m) => m.HrmWorkShiftModule)
    },
    {
      path:"work-history",
      loadChildren: () =>
         import("./work-history/work-history.module").then((m) => m.WorkHistoryModule)
    },
    {
      path: "promotion-history",
      loadChildren: () =>
        import("./hrm-promo-history/hrm-promo-history.module").then(
          (m) => m.HrmPromotionHistoryModule
        ),
    }
    
];

@NgModule({
   imports: [CommonModule, TranslateModule, RouterModule.forChild(childRoutes)],
   declarations: [],
   schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class hrmModule { }