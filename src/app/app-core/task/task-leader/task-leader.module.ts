import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MainComponent } from "./main/main.component";
import { RouterModule, Routes } from "@angular/router";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { ComponentButtonModule } from "~/component/button";
import {
  ComponentInputFileModule,
  ComponentInputModule,
} from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import {
  ComponentSelectHrmStaffIdModule,
  ComponentSelectTaskGroupModule,
} from "~/component/component-select";
import { SearchModule } from "~/component/component-search";
import { SanitizeHtmlServiceModule } from "~/services/sanitizehtml";
import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatListModule } from "@angular/material/list";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatDialogModule } from "@angular/material/dialog";
import { TaskListComponent } from "./task-list/task-list.component";
import { CKEditorModule } from "ckeditor4-angular";
import { MatBadgeModule } from "@angular/material/badge";
import { DragDropModule } from "@angular/cdk/drag-drop";
import { PopupInsertTaskModule } from "../ui/popup-insert-task/popup-insert-task.module";
import { PopupViewTaskModule } from "../ui/popup-view-task/popup-view-task.module";
import { ItemTaskModule } from "../ui";
import { InfinityScrollModule } from "~/directive/infinity-scroll";

const childRoutes: Routes = [
  { path: "", redirectTo: "task-leader-main" },
  { path: "task-leader-main", component: MainComponent },
];
const materialList = [
  MatCardModule,
  MatInputModule,
  MatFormFieldModule,
  MatListModule,
  MatExpansionModule,
  MatButtonModule,
  MatMenuModule,
  MatIconModule,
  MatTooltipModule,
  MatDialogModule,
  MatBadgeModule,
];

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
  ComponentSelectTaskGroupModule,
  ComponentSelectHrmStaffIdModule,
  SearchModule,
  ComponentInputFileModule,
  SanitizeHtmlServiceModule,
];
@NgModule({
  declarations: [TaskListComponent, MainComponent],
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    materialList,
    componentList,
    CKEditorModule,
    PopupViewTaskModule,
    PopupInsertTaskModule,
    DragDropModule,
    ItemTaskModule,
    InfinityScrollModule
  ],
})
export class TaskLeaderModule {}
