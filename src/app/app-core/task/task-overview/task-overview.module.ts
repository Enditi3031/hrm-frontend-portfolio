import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { TaskListComponent } from "./task-list/task-list.component";
import { RouterModule, Routes } from "@angular/router";
import { MainComponent } from "./main/main.component";
import { MatCardModule } from "@angular/material/card";
import { MatInputModule } from "@angular/material/input";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { MatListModule } from "@angular/material/list";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ComponentButtonModule } from "~/component/button";
import {
  ComponentInputFileModule,
  ComponentInputModule,
} from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import {
  ComponentSelectHrmStaffIdModule,
  ComponentSelectTaskGroupModule,
} from "~/component/component-select";
import { MatDialogModule } from "@angular/material/dialog";
import { SearchModule } from "~/component/component-search";
import { CKEditorModule } from "ckeditor4-angular";
import { SanitizeHtmlServiceModule } from "~/services/sanitizehtml";
import { PopupInsertTaskModule } from "../ui/popup-insert-task/popup-insert-task.module";
import { PopupViewTaskModule } from "../ui/popup-view-task/popup-view-task.module";
import { ItemTaskModule } from "../ui/item-task/item-task.module";
import { InfinityScrollModule } from "~/directive/infinity-scroll";

const childRoutes: Routes = [
  { path: "", redirectTo: "task-main" },
  { path: "task-main", component: MainComponent },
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
];




import { ComponentSelectPositionModule, ComponentSelectDepartmentModule  } from "~/component/component-select";
import { HeaderMatModule } from "~/component/header-mat/header-mat.module";


const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLabelModule,
  ComponentLoadingModule,
]


@NgModule({
  declarations: [TaskListComponent,MainComponent ],
   
  exports: [TaskListComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(childRoutes),
    materialList,
    componentList,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    CKEditorModule,
    PopupViewTaskModule,
    PopupInsertTaskModule,
    ItemTaskModule,
    InfinityScrollModule,

  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class TaskOverviewModule {}




