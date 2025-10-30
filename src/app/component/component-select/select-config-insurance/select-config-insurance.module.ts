import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatSelectModule } from "@angular/material/select";
import { TranslateModule } from "@ngx-translate/core";
import { SelectInsuranceComponent } from "./select-config-insurance.component";


const materialList = [
  MatSelectModule,
]

@NgModule({
  declarations: [
    SelectInsuranceComponent
  ],
  exports:[SelectInsuranceComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList
]
})
export class SelectInsuranceComponentModule{}