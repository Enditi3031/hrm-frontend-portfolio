import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";

/* material */
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatButtonModule } from "@angular/material/button";

import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";

const materialList = [
  MatButtonModule,
  MatIconModule,
  MatTooltipModule,
  MatProgressSpinnerModule,
  MatBadgeModule,
  MatMenuModule,
  MatMenuModule,
  MatListModule,
  MatCardModule,
];
const ComponentList = [
  ComponentLoadingModule,
  ComponentButtonModule,
  ComponentInputModule,
];

/* material */
import { ListGroupPermissionComponent } from "./group-permission.component";
import { MatBadgeModule } from "@angular/material/badge";
import { MatMenuModule } from "@angular/material/menu";
import { MatListModule } from "@angular/material/list";
import { ComponentLoadingModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { MatCardModule } from "@angular/material/card";
import { ProcessComponent } from "./process/process.component";

@NgModule({
  imports: [CommonModule, TranslateModule, materialList, ComponentList],
  declarations: [ListGroupPermissionComponent, ProcessComponent],
  exports: [ListGroupPermissionComponent],
})
export class ComponentGroupPermissionModule {}
