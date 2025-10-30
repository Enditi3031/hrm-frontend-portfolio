import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SelectDepartmentComponent } from './select-department.component';
import { MatSelectModule } from '@angular/material/select';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

const materialList = [
  MatSelectModule,
]

@NgModule({
  declarations: [
    SelectDepartmentComponent
  ],
  exports:[SelectDepartmentComponent],
  imports: [
    CommonModule,
    TranslateModule,
    FormsModule,
    ReactiveFormsModule,
    materialList
]
})
export class ComponentSelectDepartmentModule { }
