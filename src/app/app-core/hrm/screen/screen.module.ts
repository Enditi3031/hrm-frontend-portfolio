
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Routes, RouterModule } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { ViewStaffModule } from "../app_module/get-list-staff/get-list-staff.module";
import { ConfigPositionModule } from "../app_module/config-position/position.module";
import { ConfigTeamModule } from "../app_module/config-team/team.module";
import { ConfigDepartmentModule } from "../app_module/config-department/department.module";

import { DepartmentComponent } from "./department/department.component";
import { PositionComponent } from "./position/position.component";
import { TeamComponent } from "./team/team.component";

const childRoutes: Routes = [
    { path: "department", component: DepartmentComponent },
    { path: "position", component: PositionComponent },
    { path: "team", component: TeamComponent },
];

@NgModule({
    imports: [
        CommonModule,
        TranslateModule,
        RouterModule.forChild(childRoutes),
        ConfigDepartmentModule,
        ConfigPositionModule,
        ConfigTeamModule,
        ViewStaffModule
    ],
    declarations: [DepartmentComponent, PositionComponent, TeamComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ScreenModule { }
