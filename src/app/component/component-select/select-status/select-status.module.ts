import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { MatSelectModule } from "@angular/material/select";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { SelectStatusComponent } from "./select-status.component";


const materialList = [MatSelectModule, MatFormFieldModule];

@NgModule({
  declarations: [SelectStatusComponent],
  exports: [SelectStatusComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList,
  ],
})
export class ComponentSelectStatusdModule {}
