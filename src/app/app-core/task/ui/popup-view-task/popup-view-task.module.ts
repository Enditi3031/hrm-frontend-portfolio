import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatDialogModule } from "@angular/material/dialog";
import { SearchModule } from "~/component/component-search";
import { PopupViewTaskComponent } from "./popup-view-task.component";
import { SanitizeHtmlServiceModule } from "~/services/sanitizehtml";
import { TaskStepModule } from "../task-step/task-step.module";
import { MatFormFieldModule } from "@angular/material/form-field";
import { TextFieldModule } from "@angular/cdk/text-field";

const materialList = [
  MatCardModule,
  MatInputModule,
  MatButtonModule,
  MatMenuModule,
  MatIconModule,
  MatTooltipModule,
  MatDialogModule,
  MatFormFieldModule,
  TextFieldModule,
];

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  SearchModule,
];

@NgModule({
  declarations: [PopupViewTaskComponent],
  imports: [
    CommonModule,
    materialList,
    componentList,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    SanitizeHtmlServiceModule,
    TaskStepModule,
  ],
  exports: [PopupViewTaskComponent],
})
export class PopupViewTaskModule {}
