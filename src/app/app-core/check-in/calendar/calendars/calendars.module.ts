import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CalendarsComponent } from './get-list/get-list.component';
import { CalendarDateFormatter, CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { registerLocaleData } from '@angular/common';
import localeVi from '@angular/common/locales/vi';


import { ComponentButtonModule } from "~/component/button";
import { ComponentInputModule } from "~/component/input";
import { ComponentTableModule } from "~/component/table";
import { ComponentLabelModule, ComponentLoadingModule } from "~/component";
import { HeaderMatModule } from '~/component/header-mat/header-mat.module';

const componentList = [
    ComponentButtonModule,
    ComponentInputModule,
    ComponentTableModule,
    ComponentLabelModule,
    ComponentLoadingModule,
    HeaderMatModule
];

import { MatInputModule } from "@angular/material/input";
import { MatCardModule } from "@angular/material/card";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
const materialList = [
    MatCardModule,
    MatListModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatTooltipModule,
    MatDialogModule,
    MatButtonModule
];

import { Process_Component } from './process/process.component';
import { Process_WorkShiftComponent } from './process-work-shift/process-work-shift.component';
import { Views_Component } from './views/views.component';
import { MatButtonModule } from '@angular/material/button';

registerLocaleData(localeVi);

@NgModule({

    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        TranslateModule,
        CalendarModule.forRoot({
            provide: DateAdapter,
            useFactory: adapterFactory,
        }),
        materialList, componentList
    ],
     providers: [
    {
      provide: CalendarDateFormatter,
      useClass: CalendarsComponent
    }
  ],
    declarations: [CalendarsComponent, Process_Component, Views_Component, Process_WorkShiftComponent],
    exports: [CalendarsComponent],
    entryComponents: [Process_Component, Views_Component, Process_WorkShiftComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Calendar_EventModule { }