import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { ConfigBankGetListComponent } from "./get-list/get-list.component";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentTableModule } from "~/component/table";
import { ComponentInputModule } from "~/component/input";
import { ComponentButtonModule } from "~/component/button";
import { MatCardModule } from "@angular/material/card";
import { MatDialogModule } from "@angular/material/dialog";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { ConfigBankProcess } from "./process/process.component";
import { ComponentLoadingModule } from "~/component";
const childRoutes: Routes = [
  { path: "", redirectTo: "get-list" },
  { path: "get-list", component: ConfigBankGetListComponent },
  //{ path: "process", component: ProcessComponent },
];

@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    RouterModule.forChild(childRoutes),
    FormsModule,
    ReactiveFormsModule,
    ComponentTableModule,
    ComponentInputModule,
    ComponentButtonModule,
    MatCardModule,
    MatDialogModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule,
    ComponentLoadingModule
  ],
  declarations: [ConfigBankGetListComponent,ConfigBankProcess],
  //entryComponents: [SendMailComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ConfigBankModule {}
