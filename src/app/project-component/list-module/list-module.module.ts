import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";

/* material */
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";

const materialList = [MatButtonModule, MatIconModule, MatChipsModule];
const ComponentList = [
  ComponentLoadingModule,
  ComponentButtonModule,
  ComponentInputModule,
];

/* material */
import { MatChipsModule } from "@angular/material/chips";
import { ComponentLoadingModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ListModuleComponent } from "./list-module.component";

@NgModule({
  imports: [CommonModule, TranslateModule, materialList, ComponentList],
  declarations: [ListModuleComponent],
  exports: [ListModuleComponent],
})
export class ComponentModuleListModule {}
