import { CommonModule } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { PopupStepProcessComponent } from "./ui/popup-step-process/popup-step-process.component";

const childRoutes: Routes = [
  { path: "", redirectTo: "staff" },
  {
    path: "overview",
    loadChildren: () =>
      import("./task-overview/task-overview.module").then(
        (m) => m.TaskOverviewModule
      ),
  },
  {
    path: "task-type",
    loadChildren: () =>
      import("./task-type/task-type.module").then((m) => m.TaskTypeModule),
  },
  {
    path: "task-leader",
    loadChildren: () =>
      import("./task-leader/task-leader.module").then(
        (m) => m.TaskLeaderModule
      ),
  },
  {
    path: "task-personal",
    loadChildren: () =>
      import("./task-personal/task-personal.module").then(
        (m) => m.TaskPersonalModule
      ),
  },
];

@NgModule({
  imports: [CommonModule, TranslateModule, RouterModule.forChild(childRoutes)],
  declarations: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TaskModule {}
