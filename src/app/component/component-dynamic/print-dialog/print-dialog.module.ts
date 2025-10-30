import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponentButtonModule } from '~/component/button';
import { ComponentInputModule } from '~/component/input';
import { ComponentLoadingModule } from '~/component/loading/loading.module';
import { ComponentPrintModule } from '~/component/component-print/component-print.module';
import { MatDialogModule } from '@angular/material/dialog';
import { PrintDialogComponent } from './print-dialog.component';

const componentList = [
  ComponentButtonModule,
  ComponentInputModule,
  ComponentLoadingModule,
  ComponentPrintModule
];

const materialList = [MatDialogModule];


@NgModule({
  declarations: [
    PrintDialogComponent
  ],
  imports: [
    CommonModule,
    componentList,
    materialList
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
})
export class PrintDialogModule { }
