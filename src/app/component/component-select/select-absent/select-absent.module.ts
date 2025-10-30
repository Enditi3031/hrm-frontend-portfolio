import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatSelectModule } from "@angular/material/select";
import { TranslateModule } from "@ngx-translate/core";
import { SelectAbsentComponent } from "./select-absent.component";

const materialList = [
  MatSelectModule,
]

@NgModule({
  declarations: [
    SelectAbsentComponent
  ],
  exports:[SelectAbsentComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList
]
})
export class SelectAbsentComponentModule{}