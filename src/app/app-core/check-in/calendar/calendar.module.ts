import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentTableModule } from "~/component/table";
import { ComponentInputFileModule, ComponentInputModule } from "~/component/input";
import { ComponentButtonModule } from "~/component/button";
import { MatCardModule } from "@angular/material/card";
import { MatDialogModule } from "@angular/material/dialog";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";

import { MatSelectModule } from "@angular/material/select";

import { ComponentLabelModule, ComponentLoadingModule, HeaderMatModule } from "~/component";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { MatListModule } from "@angular/material/list";
import { Calendar_EventModule } from "./calendars/calendars.module";
import { Mains_Component } from "./main/main.component";
import { ConfigWorkTimeType_Process } from "./process/process.component";
import { ConfigWorkTime_GetList } from "./get-list/get-list.component";
import { ConfigBreakTime_Process } from "./process-break-time/process.component";

const materialList = [
    MatCardModule,
    MatIconModule,
    MatDialogModule,
    MatButtonModule,
    MatListModule,
    MatMenuModule,

];
const componentList = [
    ComponentButtonModule,
    ComponentInputModule,
    ComponentTableModule,
    ComponentLoadingModule,
    ComponentLabelModule,
    ComponentInputFileModule,
    HeaderMatModule,
];

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: Mains_Component},
  
];

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    componentList,
    materialList,
    MatCardModule,
    MatDialogModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule,MatSelectModule,
    ComponentLoadingModule,Calendar_EventModule
  ],
  declarations: [ConfigWorkTime_GetList,ConfigWorkTimeType_Process,Mains_Component,ConfigBreakTime_Process],
  //entryComponents: [SendMailComponent],
  exports:[ConfigWorkTime_GetList],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CalendarModule {}
