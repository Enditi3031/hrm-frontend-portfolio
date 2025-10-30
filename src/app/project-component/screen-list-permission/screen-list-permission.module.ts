import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";

/* material */
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";

const materialList = [
  MatButtonModule,
  MatIconModule,
  MatListModule,
  MatCardModule,
  MatChipsModule,
  MatCheckboxModule,
  MatProgressBarModule,
];
const ComponentList = [
  ComponentLoadingModule,
  ComponentButtonModule,
  ComponentInputModule,
  HeaderMatModule,
  ComponentTableModule,
  ComponentModuleListModule,
];

/* material */
import { MatCardModule } from "@angular/material/card";
import { MatListModule } from "@angular/material/list";
import { ComponentLoadingModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ScreenListomponent } from "./screen-list-permission.component";
import { MatChipsModule } from "@angular/material/chips";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { HeaderMatModule } from "~/component/header-mat/header-mat.module";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { LoadingComponent } from "./loading/loading.component";
import { ComponentModuleListModule } from "../list-module/list-module.module";

@NgModule({
  imports: [CommonModule, TranslateModule, materialList, ComponentList],
  declarations: [ScreenListomponent, LoadingComponent],
  exports: [ScreenListomponent],
})
export class ComponentScreenListModule {}
