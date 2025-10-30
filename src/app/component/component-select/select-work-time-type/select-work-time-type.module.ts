import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { MatSelectModule } from "@angular/material/select";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";

import { SelectWorkTimeTypeComponent } from "./select-work-time-type.component";

const materialList = [MatSelectModule, MatFormFieldModule];

@NgModule({
  declarations: [SelectWorkTimeTypeComponent],
  exports: [SelectWorkTimeTypeComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList,
  ],
})
export class ComponentSelectWorkTimeTypeModule {}
