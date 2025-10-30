import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SelectTemplatePrintComponent } from './select-template-print.component';
import { MatFormFieldModule } from '@angular/material/form-field';

const materialList = [
    MatSelectModule, MatFormFieldModule
]

@NgModule({
    declarations: [SelectTemplatePrintComponent],
    exports: [SelectTemplatePrintComponent],
    imports: [
        CommonModule,
        TranslateModule,
        FormsModule,
        ReactiveFormsModule,
        materialList
    ]
})

export class ComponentSelectTemplatePrintModule { }