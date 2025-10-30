import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatSidenavModule } from "@angular/material/sidenav";
import { AppCoreComponent } from "./app-core.component";
import { ComponentLayoutModule } from "../component/layout";
import { TranslateModule } from "@ngx-translate/core";
import { RouterModule, Routes } from "@angular/router";
import { ComponentButtonModule } from "~/component/button";
import { AvatarModule } from "~/directive/avatar";
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { MatDividerModule } from "@angular/material/divider";
import { MatMenuModule } from "@angular/material/menu";
import { MatListModule } from "@angular/material/list";
import { MatCardModule } from "@angular/material/card";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { ComponentSelectLanguageModule } from "~/component/component-select";
import { ComponentSearchScreenModule } from "~/component/component-search/search-screen/search-screen.module";
import { NotPermissionComponent } from "./not-per/not-per.component";
import { ChangeMyPasswordDialogComponent } from "./hrm/account/change-my-pass/change-password-dialog.component";
import { FormsModule } from "@angular/forms";
import { MatDialogModule } from "@angular/material/dialog";
import { ComponentInputModule } from "~/component/input";

const componentList = [
  ComponentLayoutModule,
  ComponentButtonModule,
  ComponentSelectLanguageModule,
  ComponentSearchScreenModule,
  ComponentInputModule,
];

const materialList = [
  MatSidenavModule,
  MatDividerModule,
  MatMenuModule,
  MatIconModule,
  MatListModule,
  MatTooltipModule,
  MatButtonModule,
  MatSnackBarModule,
  MatCardModule,
];

const appRoutes: Routes = [
  {
    path: "",
    component: AppCoreComponent,
    children: [
      //Danh mục
      { path: "", redirectTo: "category" },
      {
        path: "category",
        loadChildren: () =>
          import("./category/category.module").then((m) => m.CategoryModule),
      },
      //Sơ đồ tổ chức
      {
        path: "dashboard",
        loadChildren: () =>
          import("./dashboard/dashboard.module").then((m) => m.DashboardModule),
      },

      // Thông tin nhân sự
      {
        path: "hrm",
        loadChildren: () => import("./hrm/hrm.module").then((m) => m.hrmModule),
      },

      // Văn bản nội bộ
      {
        path: "document",
        loadChildren: () =>
          import("./document/document.module").then((m) => m.DocumentModule),
      },

      // CHẤM CÔNG
      {
        path: "check-in",
        loadChildren: () =>
          import("./check-in/check-in.module").then((m) => m.CheckInModule),
      },
      //Tính lương
      {
        path: "salary-allowance",
        loadChildren: () =>
          import("./salary-allowance/salary-allowance.module").then(
            (m) => m.SalaryAllowanceModule
          ),
      },

      //Nghỉ phép & Vắng mặt
      {
        path: "leave-absence",
        loadChildren: () =>
          import("./leave-absence/leave-absence.module").then(
            (m) => m.LeaveAbsenceModule
          ),
      },

      //Báo cáo
      {
        path: "report",
        loadChildren: () =>
          import("./report/report.module").then((m) => m.ReportModule),
      },

      //Duyệt
      {
        path: "confirm",
        loadChildren: () =>
          import("./confirm/confirm.module").then((m) => m.ConfirmModule),
      },

      //Tuyển dụng
      {
        path: "recruitment",
        loadChildren: () =>
          import("./recruitment/recruitment.module").then(
            (m) => m.RecruitmentModule
          ),
      },

      // CẤU HÌNH
      {
        path: "config",
        loadChildren: () =>
          import("./config/config.module").then((m) => m.ConfigModule),
      },
      //
      { path: "not-permission", component: NotPermissionComponent },
      { path: "**", redirectTo: "dashboard" },
    ],
  },
];
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    MatDialogModule,
    RouterModule.forChild(appRoutes),
    AvatarModule,
    ...materialList,
    ...componentList,
  ],
  declarations: [
    AppCoreComponent,
    NotPermissionComponent,
    ChangeMyPasswordDialogComponent,
  ],
})
export class AppCoreModule {}
