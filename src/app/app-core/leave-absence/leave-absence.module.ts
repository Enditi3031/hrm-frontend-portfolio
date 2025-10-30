import { CommonModule } from "@angular/common";
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { NgxQRCodeModule } from "@techiediaries/ngx-qrcode";

import { SelectAbsentComponentModule } from "~/component/component-select/select-absent/select-absent.module";

const childRoutes: Routes = [
  { path: "", redirectTo: "absence-create" },
  {
    path: "leave",
    loadChildren: () =>
      import("./leave/leave.module").then((m) => m.LeaveModule),
  },
  {
    path: "absence-create",
    loadChildren: () =>
      import("./absence-create/absence-create.module").then(
        (m) => m.AbsenceCreateModule
      ),
  },
  {
    path: "approve-leave",
    loadChildren: () =>
      import("./approve-leave/approve-leave.module").then(
        (m) => m.ApproveLeaveModule
      ),
  },
  {
    path: "calendar",
    loadChildren: () =>
      import("./calendar/calendar.module").then((m) => m.CalendarModule),
  },
  {
    path: "leave-remain",
    loadChildren: () =>
      import("./leave-remain/leave-remain.module").then(
        (m) => m.LeaveRemainModule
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
export class LeaveAbsenceModule {}
