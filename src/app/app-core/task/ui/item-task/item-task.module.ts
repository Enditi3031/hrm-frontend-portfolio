import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatCardModule } from "@angular/material/card";
import { ItemTaskComponent } from "./item-task.component";
import { ComponentButtonModule } from "~/component/button";
import { MatDialogModule } from "@angular/material/dialog";
import { MatMenuModule } from "@angular/material/menu";
import { MatIconModule } from "@angular/material/icon";
import { ComponentLabelModule } from "~/component";
import { TaskStepModule } from "../task-step/task-step.module";

@NgModule({
  declarations: [ItemTaskComponent],
  imports: [
    CommonModule,
    MatCardModule,
    ComponentButtonModule,
    MatDialogModule,
    MatMenuModule,
    MatIconModule,
    ComponentLabelModule,
    TaskStepModule,
  ],
  exports: [ItemTaskComponent],
})
export class ItemTaskModule {}
