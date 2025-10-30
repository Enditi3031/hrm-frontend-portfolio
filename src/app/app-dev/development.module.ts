import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { MainComponent } from "./main/main.component";
import { ComponentLayoutModule } from "~/component/layout";
import { MatSnackBarModule } from "@angular/material/snack-bar";
import { MatButtonModule } from "@angular/material/button";

const childRoutes: Routes = [
  {
    path: '', component: MainComponent,
    children: [
      { path: "", redirectTo: "config-screen" },
      {
        path: "demo",
        loadChildren: () => import("./demo/demo.module").then((m) => m.DemoModule),
      },
      {
        path: "config-api",
        loadChildren: () => import("./api/api.module").then((m) => m.APIModule),
      },
      {
        path: "config-screen",
        loadChildren: () => import("./config-screen/config-screen.module").then((m) => m.ConfigScreenModule),
      },
    ]
  }
];

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    MatButtonModule, ComponentLayoutModule, MatSnackBarModule,
  ],
  declarations: [MainComponent,],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class DevelopmentModule { }
