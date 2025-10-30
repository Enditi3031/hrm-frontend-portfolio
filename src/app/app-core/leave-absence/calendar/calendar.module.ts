import { RouterModule, Routes } from "@angular/router";
import { GetListCalendarComponent } from "./get-list/get-list";
import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslateModule } from "@ngx-translate/core";
import { MatCardModule } from "@angular/material/card";
import { HeaderMatModule } from "~/component";

import { MatFormFieldModule } from "@angular/material/form-field";
import { ComponentButtonModule } from "~/component/button";
import { MatSelectModule } from "@angular/material/select";
import { MatInputModule } from "@angular/material/input";

import { ComponentTableModule } from "~/component/table";

const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: GetListCalendarComponent },
];

@NgModule({
  declarations: [GetListCalendarComponent],
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    HeaderMatModule,
    MatInputModule,
    MatFormFieldModule,
    ComponentButtonModule,
    ComponentTableModule,
    MatSelectModule,
  ],
})
export class CalendarModule {}
