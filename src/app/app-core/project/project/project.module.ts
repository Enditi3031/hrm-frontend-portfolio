
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatCardModule } from "@angular/material/card";
import { ComponentInputModule } from "~/component/input";
import { ComponentButtonModule } from "~/component/button";
import { ComponentTableModule } from "~/component/table";
import {
  ComponentLoadingModule,
  ComponentLabelModule,
  HeaderMatModule,
} from "~/component/index";

import { MainComponent } from "./main/main.component";
import { SearchModule } from "~/component/component-search";
import { PopupProcessProjectComponent } from './ui/popup-process-project/popup-process-project.component';
import { ListStaffComponent } from './ui/list-staff/list-staff.component';
import { MatListModule } from "@angular/material/list";
import { MatMenuModule } from "@angular/material/menu";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { MatChipsModule } from "@angular/material/chips";
import { TaskListComponent } from "./ui/task-list/task-list.component";
import { ItemTaskModule, PopupInsertTaskModule } from "~/app-core/task/ui";
import { InfinityScrollModule } from "~/directive/infinity-scroll";

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentTableModule,
  ComponentLoadingModule,
  ComponentLabelModule,
  SearchModule,
  HeaderMatModule,
  PopupInsertTaskModule,
  ItemTaskModule
];

const materialList = [
  MatCardModule,
  MatListModule,
  MatExpansionModule,
  MatMenuModule,
  MatIconModule,
  MatButtonModule,
  MatChipsModule
];

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: MainComponent },
];

@NgModule({
 
  imports: [
    CommonModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    materialList,
    componentList,
    InfinityScrollModule
  ],
  declarations: [MainComponent, PopupProcessProjectComponent, ListStaffComponent, TaskListComponent],
  entryComponents: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ProjectModule { }

    

