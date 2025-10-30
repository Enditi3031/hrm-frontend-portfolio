import { NgModule } from "@angular/core";
import { ApproveWorkShiftGetList } from "./get-list/get-list.component";
import { ApproveWorkShiftProcess } from "./process/process.component";
import { path } from "@amcharts/amcharts4/core";
import { RouterModule, Routes } from "@angular/router";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ComponentSelectWorkTimeTypeModule } from "~/component/component-select/select-work-time-type/select-work-time-type.module";
import { ComponentTableModule } from "~/component/table";
import { ComponentInputModule } from "~/component/input";
import { ComponentButtonModule } from "~/component/button";
import { MatCardModule } from "@angular/material/card";
import { MatDialogModule } from "@angular/material/dialog";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatMenuModule } from "@angular/material/menu";
import { MatSelectModule } from "@angular/material/select";
import { MatFormFieldModule } from "@angular/material/form-field";
import { ComponentLoadingModule, HeaderMatModule } from "~/component";
import { ComponentSelectHrmStaffIdModule } from "~/component/component-select";
const childRoutes :Routes = [
    {path:"" , redirectTo:"get-list"},
    {path:"get-list", component:ApproveWorkShiftGetList}
]
@NgModule({
    imports:[
        CommonModule,
            TranslateModule,
            RouterModule.forChild(childRoutes),
            FormsModule,
            ReactiveFormsModule,
            ComponentSelectWorkTimeTypeModule,
            ComponentTableModule,
            ComponentInputModule,
            ComponentButtonModule,
            MatCardModule,
            MatDialogModule,
            MatInputModule,
            MatIconModule,
            MatTooltipModule,
            MatMenuModule,
            MatSelectModule,
            MatFormFieldModule,
            ComponentLoadingModule,
            ComponentSelectHrmStaffIdModule,
            HeaderMatModule
    ],
    declarations:[ApproveWorkShiftGetList,ApproveWorkShiftProcess]
})
export class ApproveWorkShiftModule{

}