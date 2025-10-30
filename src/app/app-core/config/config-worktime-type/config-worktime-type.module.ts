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
import { ConfigWorkTimeTypeProcess } from "./process/process.component";
import { MatSelectModule } from "@angular/material/select";
import { ConfigWorkTimeGetList } from "./get-list/get-list.component";
import { ComponentLabelModule, ComponentLoadingModule, HeaderMatModule } from "~/component";
import { MatButtonModule } from "@angular/material/button";
import { MatMenuModule } from "@angular/material/menu";
import { MatListModule } from "@angular/material/list";
import { MainComponent } from "./main/main.component";
import { ConfigBreakTimeProcess } from "./process-break-time/process.component";
import { CalendarEventModule } from "./calendar/calendar.module";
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
  { path: "get-list", component: MainComponent},
  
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
    ComponentLoadingModule,CalendarEventModule
  ],
  declarations: [ConfigWorkTimeGetList,ConfigWorkTimeTypeProcess,MainComponent,ConfigBreakTimeProcess],
  //entryComponents: [SendMailComponent],
  exports:[ConfigWorkTimeGetList],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ConfigWorkTimeModule {}
