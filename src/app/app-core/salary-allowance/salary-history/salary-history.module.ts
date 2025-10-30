import { CommonModule } from "@angular/common";
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule, Routes } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { GetListHistorySalaryComponent } from "./get-list/get-list";
import { ComponentButtonModule } from "~/component/button";
import { ComponentTableModule } from "~/component/table";
import { ComponentInputModule } from "~/component/input";
import { MatCardModule } from "@angular/material/card";
import { ComponentLoadingModule } from "~/component";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatSelectModule } from "@angular/material/select";
import { MatFormFieldModule } from "@angular/material/form-field";
import { ProcessComponent } from "./process/process";
import { MatDialogModule } from "@angular/material/dialog";
import { ComponentSelectStatusdModule } from "~/component/component-select/select-status/select-status.module";

const componentList = [
    ComponentButtonModule,
    ComponentTableModule,
    ComponentInputModule,
    ComponentLoadingModule,
    ComponentSelectHrmStaffIdModule,
    ComponentSelectStatusdModule
];

const materialList = [
    MatCardModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule,
    MatSelectModule,
    MatFormFieldModule,
    MatDialogModule
];

const childRoutes: Routes = [
    {path: "", redirectTo: "get-list"},
    {path: "get-list", component: GetListHistorySalaryComponent}
];

@NgModule({
    declarations: [GetListHistorySalaryComponent, ProcessComponent],
    imports: [
        CommonModule,
        TranslateModule,
        RouterModule.forChild(childRoutes),
        FormsModule,
        ReactiveFormsModule,
        ...materialList,
        ...componentList
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SalaryHistoryModule {}