import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SearchObjectApiComponent } from "./search-object-api.component";
import { MatSelectModule } from "@angular/material/select";
import { MatInputModule } from "@angular/material/input";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { ComponentLoadingModule } from "~/component/loading/loading.module";
import { MatFormFieldModule } from "@angular/material/form-field";
import { ActionDirectiveModule } from "~/directive/action";

const materialList = [
  MatSelectModule,
  MatInputModule,
  MatFormFieldModule,
  MatAutocompleteModule,
  MatProgressBarModule,
  ComponentLoadingModule,
];

@NgModule({
  declarations: [SearchObjectApiComponent],
  exports: [SearchObjectApiComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList,
    ActionDirectiveModule,
  ],
})
export class ComponentSearchObjectApiModule {}
