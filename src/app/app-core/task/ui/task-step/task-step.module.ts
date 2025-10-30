import { Component, NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TaskStepComponent } from "./task-step.component";
import { SearchModule } from "~/component/component-search";
import { ComponentButtonModule } from "~/component/button/button.module";
import { DragDropModule } from "@angular/cdk/drag-drop";
import { MatIconModule } from "@angular/material/icon";

@NgModule({
  declarations: [TaskStepComponent],
  imports: [CommonModule, SearchModule, ComponentButtonModule, DragDropModule, MatIconModule],
  exports: [TaskStepComponent],
})
export class TaskStepModule {}
