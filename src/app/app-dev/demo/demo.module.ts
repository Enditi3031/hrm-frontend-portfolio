import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TranslateModule } from '@ngx-translate/core';
import { RouterModule, Routes } from '@angular/router';
import { DemoComponent } from './demo.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ComponentInputModule } from '~/component/input';
import { ComponentButtonModule } from '~/component/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { HeaderMatModule } from '~/component/header-mat/header-mat.module';

const componentList = [
    ComponentButtonModule,
    ComponentInputModule,
    HeaderMatModule
];
const appRoutes: Routes = [
    {
        path: "", component: DemoComponent,

    },
];

@NgModule({
    imports: [
        CommonModule,
        TranslateModule,
        FormsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        RouterModule.forChild(appRoutes),

        componentList
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA],
    declarations: [DemoComponent]
})
export class DemoModule { }
