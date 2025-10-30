import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { PermissionComponent } from "./permission-module.component";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatExpansionModule } from "@angular/material/expansion";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatCardModule } from "@angular/material/card";
import { MatChipsModule } from "@angular/material/chips";

const materialList = [
  MatButtonModule,
  MatIconModule,
  MatExpansionModule,
  MatTooltipModule,
  MatCheckboxModule,
  MatCardModule,
  MatChipsModule,
];

@NgModule({
  declarations: [PermissionComponent],
  exports: [PermissionComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList,
  ],
})
export class ComponentPermissionModule {}
