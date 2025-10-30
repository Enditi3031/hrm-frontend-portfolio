import { CommonModule } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";

const childRoutes: Routes = [
  { path: "", redirectTo: "staff" },
  {
    path: "project",
    loadChildren: () =>
      import("./project/project.module").then(
        (m) => m.ProjectModule
      ),
  },
];

@NgModule({
  imports: [CommonModule, TranslateModule, RouterModule.forChild(childRoutes)],
  declarations: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ProjectModule { }
