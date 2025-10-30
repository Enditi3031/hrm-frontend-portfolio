import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { InputComponent } from './input.component';
import { NumberDirectiveModule } from '~/directive/number';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatRadioModule } from '@angular/material/radio';
import { MAT_DATE_LOCALE, MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { CurrencyDirectiveModule } from '~/directive/currency';
import { QuantityDirectiveModule } from '~/directive/quantity';
import { MatTooltipModule } from '@angular/material/tooltip';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { ActionDirectiveModule } from '~/directive/action';
import { YearComponent } from './year/year.component';
import { MonthComponent } from './month/month.component';

const materialList = [
    MatFormFieldModule,
    MatSelectModule,
    MatRadioModule,
    MatCheckboxModule,
    MatIconModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTooltipModule,
    MatSlideToggleModule
]

const componentList = [
    InputComponent
]

const directiveList = [
    CurrencyDirectiveModule, NumberDirectiveModule, QuantityDirectiveModule,ActionDirectiveModule
]
@NgModule({
    declarations: [componentList, YearComponent, MonthComponent],

    imports: [
        CommonModule,
        TranslateModule,
        FormsModule,
        ReactiveFormsModule,
        materialList,
        directiveList
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
    exports: [componentList],
    providers: [
        { provide: MAT_DATE_LOCALE, useValue: "en-GB" }
    ],
})

export class ComponentInputModule { }
