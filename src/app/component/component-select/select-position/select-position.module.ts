import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SelectPositionComponent } from './select-position.component';
import { MatSelectModule } from '@angular/material/select';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

const materialList = [
  MatSelectModule,
]

@NgModule({
  declarations: [
    SelectPositionComponent
  ],
  exports:[SelectPositionComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList
]
})
export class ComponentSelectPositionModule { }
