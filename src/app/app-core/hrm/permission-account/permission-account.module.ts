import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule, Routes } from "@angular/router";

const childRoutes: Routes = [
  { path: "", redirectTo: "user" },
  {
    path: "user",
    loadChildren: () =>
      import("./permission-account/permission-account.module").then(
        (m) => m.PermissionAccountModule
      ),
  },
  {
    path: "group",
    loadChildren: () =>
      import(
        "./permission-account-by-group/permission-account-by-group.module"
      ).then((m) => m.PmsAccountByGroupModule),
  },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(childRoutes)],
})
export class PermissionAccountModule {}
