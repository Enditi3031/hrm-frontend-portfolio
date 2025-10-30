import { CommonModule } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from "@angular/material/card";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatDialogModule } from "@angular/material/dialog";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { RouterModule, Routes } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentButtonModule } from "~/component/button";
import { ComponentSearchObjectApiModule } from "~/component/component-search/search-object-api/search-object-api.module";
import { ComponentSelectBizApiModule } from "~/component/component-select/select-biz-api/select-biz-api.module";
import {
  ComponentAlertModule,
  ComponentLabelModule,
  ComponentLoadingModule,
} from "~/component/index";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentModuleListModule } from "~/project-component/list-module/list-module.module";
import { ComponentScreenListModule } from "~/project-component/screen-list-permission/screen-list-permission.module";
import { ConfigScreenPermissionComponent } from "./main/main.component";
import { ProcessComponent } from "./process/process.component";
import { ConfigScreenAPIDialogComponent } from "./ui/config-screen-api-dialog/config-screen-api-dialog.component";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLoadingModule,
  ComponentLabelModule,
  ComponentAlertModule,
  ComponentModuleListModule,
  ComponentScreenListModule,
  ComponentSearchObjectApiModule,
  ComponentSelectBizApiModule,
];

const materialList = [
  MatInputModule,
  MatButtonModule,
  MatIconModule,
  MatCheckboxModule,
  MatCardModule,
  MatDialogModule,
  MatFormFieldModule,
];

const childRoutes: Routes = [
  { path: "", redirectTo: "permission" },
  { path: "permission", component: ConfigScreenPermissionComponent },
];

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    materialList,
    componentList,
  ],
  declarations: [
    ConfigScreenPermissionComponent,
    ProcessComponent,
    ConfigScreenAPIDialogComponent,
  ],
  entryComponents: [ProcessComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ConfigScreenModule { }