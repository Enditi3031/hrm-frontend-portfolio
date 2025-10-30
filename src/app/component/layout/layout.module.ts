import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { NgModule, CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { ComponentLayoutSidebar } from './sidebar/sidebar.component';
import { ComponentLayoutFooter } from './footer/footer.component';

import { MatListModule } from '@angular/material/list';
import { MatIconModule, } from '@angular/material/icon';
import { HeaderRightComponent } from './header-right/header-right.component'
import { ComponentButtonModule } from '../button';
import { MatTooltipModule } from '@angular/material/tooltip';

const materialList = [
    MatListModule,
    MatIconModule,
    MatTooltipModule
]

const componentList = [
    ComponentLayoutSidebar,
    ComponentLayoutFooter,
    HeaderRightComponent
]

@NgModule({
    imports: [
        CommonModule,
        TranslateModule,
        RouterModule,
        materialList,
        ComponentButtonModule
    ],
    declarations: [componentList],
    exports: [componentList],
    schemas: [
        CUSTOM_ELEMENTS_SCHEMA,
        NO_ERRORS_SCHEMA
    ],
})
export class ComponentLayoutModule { }
