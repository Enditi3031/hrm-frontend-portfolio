import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatSelectModule } from "@angular/material/select";
import { MatInputModule } from "@angular/material/input";
import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { ComponentLoadingModule } from "~/component/loading/loading.module";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { SearchPersonnelComponent } from "./search-personnel.component";
import { ActionDirectiveModule } from "~/directive/action";
import { MatIconModule } from "@angular/material/icon";
import { MatTooltipModule } from "@angular/material/tooltip";

const materialList = [
  MatSelectModule,
  MatInputModule,
  MatAutocompleteModule,
  ComponentLoadingModule,
  MatFormFieldModule,
  MatProgressBarModule,
  MatIconModule,
  MatTooltipModule
];

@NgModule({
  declarations: [SearchPersonnelComponent],
  exports: [SearchPersonnelComponent],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslateModule,
    FormsModule,
    materialList,
    ActionDirectiveModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA,NO_ERRORS_SCHEMA],
})
export class ComponentSearchPersonnelModule { }
