import { NgModule } from "@angular/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatSelectModule } from "@angular/material/select";
import { SelectDisciplineComponent } from "./select-discipline.component";
import { CommonModule } from "@angular/common";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

const materialList = [MatSelectModule, MatFormFieldModule];

@NgModule({
  declarations: [SelectDisciplineComponent],
  exports: [SelectDisciplineComponent],
  imports: [
    CommonModule,
    materialList,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
  ],
})
export class ComponentSelectDisciplineModule {}
