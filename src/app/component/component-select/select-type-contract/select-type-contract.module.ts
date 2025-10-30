import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { MatSelectModule } from "@angular/material/select";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { SelectTypeContract } from "./select-type-contract.component";



const materialList = [MatSelectModule, MatFormFieldModule];

@NgModule({
  declarations: [SelectTypeContract],
  exports: [SelectTypeContract],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList,
  ],
})
export class ComponentSelectTypeContracdModule {}
