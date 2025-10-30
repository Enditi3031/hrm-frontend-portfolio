import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponentButtonModule } from '~/component/button';
import { ComponentLoadingModule } from '~/component/loading/loading.module';
import { MatCardModule } from '@angular/material/card';
import { TranslateModule } from '@ngx-translate/core';
import { ActionDirectiveModule } from '~/directive/action';
import { ComponentInputModule } from '~/component/input';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SanitizeHtmlServiceModule } from "~/services/sanitizehtml";
import { HeaderMatModule } from '~/component/header-mat';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { ComponentLabelModule } from '~/component/label/label.module';
import { ViewTaskComponent } from './view-task.component';

const componentList = [
  ComponentButtonModule,
  ComponentLoadingModule,
  ComponentInputModule,
  HeaderMatModule,
  ComponentLabelModule,
];

const materialList = [MatCardModule,MatAutocompleteModule];

@NgModule({
  declarations: [
    ViewTaskComponent
  ],
  imports: [
    CommonModule,
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList,
    componentList,
    ActionDirectiveModule,
    SanitizeHtmlServiceModule,
  ],
  entryComponents: [ViewTaskComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
  exports:[ViewTaskComponent]

})
export class ViewTaskModule { }
