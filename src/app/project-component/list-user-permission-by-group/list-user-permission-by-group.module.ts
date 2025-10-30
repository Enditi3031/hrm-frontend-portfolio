import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { TranslateModule } from "@ngx-translate/core";

/* material */
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";

const materialList = [
  MatButtonModule,
  MatIconModule,
  ComponentTableModule,
  MatListModule,
  MatCardModule,
  MatCheckboxModule,
];
const ComponentList = [
  ComponentLoadingModule,
  ComponentButtonModule,
  ComponentInputModule,
];

/* material */
import { MatCardModule } from "@angular/material/card";
import { MatListModule } from "@angular/material/list";
import { ComponentLoadingModule } from "~/component";
import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { AddUserToGroupComponent } from "./add-user-to-group-dialog/add-user-to-group-dialog.component";
import { ListListUserPermissionByGroupComponent } from "./list-user-permission-by-group.component";
import { MatCheckboxModule } from "@angular/material/checkbox";

@NgModule({
  imports: [CommonModule, TranslateModule, materialList, ComponentList],
  declarations: [
    ListListUserPermissionByGroupComponent,
    AddUserToGroupComponent,
  ],
  exports: [ListListUserPermissionByGroupComponent],
})
export class ComponentListUserPermissionByGroupModule {}
