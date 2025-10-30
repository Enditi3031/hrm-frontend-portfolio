import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentInputModule } from "~/component/input";
import { ComponentButtonModule } from "~/component/button";
import { ComponentTableModule } from "~/component/table";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { MatCardModule } from "@angular/material/card";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLoadingModule,
  ComponentLabelModule,
  MatCardModule,

]

import { DashboardMainComponent } from "./main/main.module";
import { HeaderMatModule } from "~/component/header-mat/header-mat.module";

const appRoutes: Routes = [
  { path: "", redirectTo: "dashboard" },
  { path: "dashboard", loadChildren: () => import("./main/main.module").then((r) => r.DashboardMainComponent) },
  {
    path: "department",
    loadChildren: () =>
      import("./department/department.module").then((r) => r.DepartmentModule),
  },
  {
    path: "position",
    loadChildren: () =>
      import("./position/position.routes").then((r) => r.PositionModule),
  },
  {
    path: "code-department-position",
    loadChildren: () =>
      import("./code-department-position/code-department-position.module").then(
        (r) => r.CodeDepartmentPositionModule
      ),
  },
];
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(appRoutes),
    componentList,
    ComponentInputModule,
    HeaderMatModule,
    
  ],
  declarations: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class DashboardModule {}
