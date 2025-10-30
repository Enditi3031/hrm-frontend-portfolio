import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatSelectModule } from "@angular/material/select";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { SelectMonthComponent } from "./select-month.component";

const materialList = [MatSelectModule];

@NgModule({
  declarations: [SelectMonthComponent],
  exports: [SelectMonthComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList,
  ],
})
export class SelectMonthModule {}
