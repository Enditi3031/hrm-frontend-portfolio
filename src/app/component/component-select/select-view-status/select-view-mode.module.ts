import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatSelectModule } from '@angular/material/select';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {  SelectViewStatusComponent } from './select-view-mode.component';

const materialList = [
  MatSelectModule,
]

@NgModule({
  declarations: [
    SelectViewStatusComponent
  ],
  exports:[SelectViewStatusComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList
]
})
export class ComponentSelectViewModeModule { }
