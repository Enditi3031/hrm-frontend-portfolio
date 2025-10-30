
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


import { HeaderMatModule } from "~/component/header-mat/header-mat.module";

const appRoutes: Routes = [
  { path: "", redirectTo: "confirm-absent" },
  { path: "confirm-absent", loadChildren: () => import("./confirm-absent/confirm-absent.module").then((r) => r.ConfirmLeaveModule) },
  { path: "confirm-advance", loadChildren: () => import("./confirm-advance/confirm-advance.module").then((m) => m.ComfirmAdvanceModule )}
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

export class ConfirmModule {}