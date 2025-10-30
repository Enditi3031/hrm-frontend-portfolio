import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatSelectModule } from "@angular/material/select";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { SelectYearComponent } from "./select-year.component";

const materialList = [MatSelectModule];

@NgModule({
  declarations: [SelectYearComponent],
  exports: [SelectYearComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList,
  ],
})
export class SelectYearModule {}
