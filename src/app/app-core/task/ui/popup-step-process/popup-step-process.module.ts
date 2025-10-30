import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { PopupStepProcessComponent } from "./popup-step-process.component";
import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { SearchModule } from "~/component/component-search";
import { MatDialogModule } from "@angular/material/dialog";

const materialList = [
  MatCardModule,
  MatInputModule,
  MatButtonModule,
  MatMenuModule,
  MatIconModule,
  MatTooltipModule,
  MatDialogModule,
];

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  SearchModule,
];

@NgModule({
  declarations: [PopupStepProcessComponent],
  imports: [CommonModule, materialList, componentList],
  exports: [PopupStepProcessComponent],
})
export class PopupStepProcessModule {}
