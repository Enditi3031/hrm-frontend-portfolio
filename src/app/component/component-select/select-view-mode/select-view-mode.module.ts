import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatSelectModule } from '@angular/material/select';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SelectViewModeComponent } from './select-view-mode.component';

const materialList = [
  MatSelectModule,
]

@NgModule({
  declarations: [
    SelectViewModeComponent
  ],
  exports:[SelectViewModeComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList
]
})
export class ComponentSelectViewModeModule { }
